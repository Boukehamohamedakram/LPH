import requests
from django.conf import settings
from django.http import JsonResponse
from rest_framework.views import APIView
from rest_framework.response import Response
from django.db.models import Avg, Count
from .models import Article, Notation
from .serializers import CommentaireSerializer


def _resolve_category_id(slug: str) -> int | None:
    try:
        res = requests.get(
            f"{settings.WORDPRESS_API_URL}/categories",
            params={"slug": slug},
            timeout=10,
        )
        res.raise_for_status()
        data = res.json()
        return data[0]["id"] if data else None
    except (requests.RequestException, IndexError, KeyError):
        return None


def get_posts(request):
    url = f"{settings.WORDPRESS_API_URL}/posts"
    params: dict = {"_embed": 1}

    search = request.GET.get("search", "").strip()
    if search:
        params["search"] = search

    per_page = request.GET.get("per_page", "10")
    if per_page.isdigit():
        params["per_page"] = int(per_page)

    exclude = request.GET.get("exclude", "").strip()
    if exclude:
        params["exclude"] = exclude

    category_slug = request.GET.get("category", "").strip()
    if category_slug:
        cat_id = _resolve_category_id(category_slug)
        if cat_id:
            params["categories"] = cat_id

    categories_ids = request.GET.get("categories", "").strip()
    if categories_ids and not category_slug:
        params["categories"] = categories_ids

    try:
        res = requests.get(url, params=params, timeout=10)
        res.raise_for_status()
    except requests.RequestException as e:
        return JsonResponse({"error": f"Impossible de récupérer les articles : {e}"}, status=502)

    posts = res.json()

    hidden_slugs = set(
        Article.objects.filter(is_visible=False).values_list("slug", flat=True)
    )
    posts = [p for p in posts if p.get("slug") not in hidden_slugs]

    return JsonResponse(posts, safe=False)


def get_post_by_slug(request, slug):
    article_obj = Article.objects.filter(slug=slug).first()
    if article_obj and not article_obj.is_visible:
        return JsonResponse({"error": "Article introuvable"}, status=404)

    url = f"{settings.WORDPRESS_API_URL}/posts"
    params = {"slug": slug, "_embed": 1}

    try:
        res = requests.get(url, params=params, timeout=10)
        res.raise_for_status()
    except requests.RequestException as e:
        return JsonResponse({"error": f"Erreur réseau : {e}"}, status=502)

    data = res.json()
    if not data:
        return JsonResponse({"error": "Article introuvable"}, status=404)
    return JsonResponse(data[0], safe=False)


def get_session_key(request) -> str:
    if not request.session.session_key:
        request.session.create()
    return request.session.session_key


class ArticleNotationView(APIView):
    authentication_classes = []

    def get(self, request, slug):
        article, _ = Article.objects.get_or_create(slug=slug)
        notations = article.notations.all()
        aggregates = notations.aggregate(average=Avg("score"), count=Count("id"))
        session_key = get_session_key(request)
        user_notation = notations.filter(session_key=session_key).first()
        return Response({
            "average": round(aggregates["average"] or 0, 1),
            "count": aggregates["count"],
            "user_score": user_notation.score if user_notation else None,
        })

    def post(self, request, slug):
        try:
            score = int(request.data.get("score"))
        except (TypeError, ValueError):
            return Response({"error": "Score invalide (1-5)"}, status=400)

        if score not in [1, 2, 3, 4, 5]:
            return Response({"error": "Score invalide (1-5)"}, status=400)

        article, _ = Article.objects.get_or_create(slug=slug)
        session_key = get_session_key(request)

        notation, created = Notation.objects.update_or_create(
            article=article,
            session_key=session_key,
            defaults={"score": score},
        )

        aggregates = article.notations.aggregate(average=Avg("score"), count=Count("id"))
        return Response({
            "average": round(aggregates["average"] or 0, 1),
            "count": aggregates["count"],
            "user_score": score,
            "updated": not created,
        })


class ArticleCommentaireListView(APIView):
    authentication_classes = []

    def get(self, request, slug):
        article, _ = Article.objects.get_or_create(slug=slug)
        commentaires = article.commentaires.filter(is_approved=True).order_by("-created_at")[:20]
        return Response({
            "count": article.commentaires.filter(is_approved=True).count(),
            "results": CommentaireSerializer(commentaires, many=True).data,
        })

    def post(self, request, slug):
        serializer = CommentaireSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=400)
        article, _ = Article.objects.get_or_create(slug=slug)
        serializer.save(article=article)
        return Response(serializer.data, status=201)


def get_categories(request):
    url = f"{settings.WORDPRESS_API_URL}/categories"
    try:
        res = requests.get(url, timeout=10)
        res.raise_for_status()
    except requests.RequestException as e:
        return JsonResponse({"error": f"Impossible de récupérer les catégories : {e}"}, status=502)

    categories = res.json()
    formatted = [
        {
            "id": cat.get("id"),
            "name": cat.get("name"),
            "slug": cat.get("slug"),
            "article_count": cat.get("count", 0),
        }
        for cat in categories
        if cat.get("count", 0) > 0 and cat.get("slug") != "non-classe"
    ]
    formatted.sort(key=lambda x: x["name"].lower())
    return JsonResponse(formatted, safe=False)
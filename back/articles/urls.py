from django.urls import path
from .views import (
    get_posts,
    get_post_by_slug,
    ArticleNotationView,
    ArticleCommentaireListView,
    get_categories,
)

urlpatterns = [
    path("", get_posts),
    path("categories/", get_categories),
    path("<slug:slug>/", get_post_by_slug),
    path("<slug:slug>/notation/", ArticleNotationView.as_view()),
    path("<slug:slug>/commentaires/", ArticleCommentaireListView.as_view()),
]
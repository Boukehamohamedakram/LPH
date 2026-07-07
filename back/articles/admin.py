from django.contrib import admin
from .models import Article, Notation, Commentaire


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ("slug", "is_visible", "commentaire_count", "average_notation")
    list_filter = ("is_visible",)
    list_editable = ("is_visible",)
    search_fields = ("slug",)

    def commentaire_count(self, obj):
        return obj.commentaires.filter(is_approved=True).count()
    commentaire_count.short_description = "Commentaires approuvés"

    def average_notation(self, obj):
        from django.db.models import Avg
        avg = obj.notations.aggregate(v=Avg("score"))["v"]
        return round(avg, 1) if avg else "—"
    average_notation.short_description = "Note moyenne"


@admin.register(Commentaire)
class CommentaireAdmin(admin.ModelAdmin):
    list_display = ("author_name", "article", "is_approved", "created_at")
    list_filter = ("is_approved", "created_at")
    search_fields = ("author_name", "content", "article__slug")
    list_editable = ("is_approved",)
    ordering = ("-created_at",)
    readonly_fields = ("created_at",)


@admin.register(Notation)
class NotationAdmin(admin.ModelAdmin):
    list_display = ("article", "score", "created_at", "updated_at")
    list_filter = ("score",)
    search_fields = ("article__slug",)
    readonly_fields = ("session_key", "created_at", "updated_at")
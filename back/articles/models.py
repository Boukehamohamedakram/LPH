from django.db import models


class Article(models.Model):
    slug = models.SlugField(unique=True)
    is_visible = models.BooleanField(
        default=True,
        verbose_name="Visible sur le site",
        help_text="Décocher pour masquer cet article"
    )

    def __str__(self):
        return self.slug


class Notation(models.Model):
    article = models.ForeignKey(Article, on_delete=models.CASCADE, related_name="notations")
    session_key = models.CharField(max_length=40)
    score = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ("article", "session_key")

    def __str__(self):
        return f"{self.article.slug} — {self.score}/5"


class Commentaire(models.Model):
    article = models.ForeignKey(Article, on_delete=models.CASCADE, related_name="commentaires")
    author_name = models.CharField(max_length=100)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_approved = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.author_name} — {self.article.slug}"
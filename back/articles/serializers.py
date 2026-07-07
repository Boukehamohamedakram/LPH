from rest_framework import serializers
from .models import Notation, Commentaire


class NotationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notation
        fields = ["score"]


class CommentaireSerializer(serializers.ModelSerializer):
    class Meta:
        model = Commentaire
        fields = ["id", "author_name", "content", "created_at"]
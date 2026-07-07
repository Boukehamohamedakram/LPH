from rest_framework import serializers
from .models import FAQZakat, FAQAssociation

class FAQZakatSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQZakat
        fields = ["id", "question", "reponse", "ordre_affichage"]

class FAQAssociationSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQAssociation
        fields = ["id", "question", "reponse", "ordre_affichage"]

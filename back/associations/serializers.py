from rest_framework import serializers
from .models import Association, DomaineIntervention, Territoire


class AssociationPreviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Association
        fields = ["nom", "logo", "site_url"]

class DomaineInterventionSerializer(serializers.ModelSerializer):
    class Meta:
        model = DomaineIntervention
        fields = ["id", "name"]

class LieuInterventionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Territoire
        fields = ["id", "name"]

class AssociationSerializer(serializers.ModelSerializer):
    
    domaine_intervention = DomaineInterventionSerializer(read_only=True)
    territoires = LieuInterventionSerializer(many=True, read_only=True)
    fondee = serializers.SerializerMethodField()
    partenaire_depuis = serializers.SerializerMethodField()

    def get_fondee(self, obj):
        return obj.fondee.year if obj.fondee else None

    def get_partenaire_depuis(self, obj):
        return obj.partenaire_depuis.year if obj.partenaire_depuis else None

    class Meta:
        model = Association
        fields = [
            "id",
            "nom",
            "domaine_intervention",
            "lieu",
            "description",
            "pays_intervention",
            "fondee",
            "partenaire_depuis",
            "recu_fiscal",
            "discover_url",
            "territoires",
            "site_url",
            "logo",
        ]
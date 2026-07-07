from django.contrib import admin
from django import forms
from .models import Association, DomaineIntervention, Territoire

@admin.register(DomaineIntervention)
class DomaineInterventionAdmin(admin.ModelAdmin):
    search_fields = ["name"]

@admin.register(Territoire)
class TerritoireAdmin(admin.ModelAdmin):
    search_fields = ["name"]

@admin.register(Association)
class AssociationAdmin(admin.ModelAdmin):

    list_display = (
        "nom",
        "domaine_intervention",
        "lieu",
        "partenaire_depuis",
        "recu_fiscal"
    )

    search_fields = ("nom", "lieu")
    list_filter = ("domaine_intervention","territoires", "recu_fiscal")
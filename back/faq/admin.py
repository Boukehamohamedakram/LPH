from django.contrib import admin
from .models import FAQZakat, FAQAssociation

@admin.register(FAQZakat)
class FAQZakatAdmin(admin.ModelAdmin):
    list_display = ["question", "ordre_affichage"]
    list_editable = ["ordre_affichage"]
    ordering = ["ordre_affichage"]

@admin.register(FAQAssociation)
class FAQAssociationAdmin(admin.ModelAdmin):
    list_display = ["question", "ordre_affichage"]
    ordering = ["ordre_affichage"]
    list_editable = ["ordre_affichage"]
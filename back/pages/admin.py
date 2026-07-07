from django.contrib import admin
from solo.admin import SingletonModelAdmin
from .models import (
    AboutPage, LandingPage, CalculateurFeature,
    AssociationsPage, NotGuaranteedItem, ZakatPage,
    BlogPage, LegalPage, LegalSection, CalendarContent, DateContent,
    SiteConfiguration, MissionStat, LabeliseesStat
)


@admin.register(AboutPage)
class AboutPageAdmin(SingletonModelAdmin):
    fieldsets = [
        ("En-tête", {
            "fields": ["header_title", "header_subtitle"]
        }),
        ("Section 1", {
            "fields": [
                "section_1_label", "section_1_title", "section_1_text",
                "section_1_media_type", "section_1_image", "section_1_video_url",
            ]
        }),
        ("Section Cards", {
            "fields": [
                "cards_title", "cards_subtitle",
                "card1_icon", "card1_title", "card1_desc",
                "card2_icon", "card2_title", "card2_desc",
                "card3_icon", "card3_title", "card3_desc",
            ]
        }),
        ("Section 2", {
            "fields": [
                "section_2_label", "section_2_title", "section_2_text",
                "section_2_media_type", "section_2_image", "section_2_video_url",
            ]
        }),
    ]


@admin.register(BlogPage)
class BlogPageAdmin(SingletonModelAdmin):
    fieldsets = [
        ("En-tête", {
            "fields": ["title", "subtitle"]
        }),
    ]


class CalculateurFeatureInline(admin.TabularInline):
    model  = CalculateurFeature
    extra  = 1
    fields = ["label"]

class MissionStatInline(admin.TabularInline):
    model  = MissionStat
    extra  = 1
    fields = ['number', 'label']

class LabeliseesStatInline(admin.TabularInline):
    model  = LabeliseesStat
    extra  = 1
    fields = ['number', 'label']

@admin.register(LandingPage)
class LandingPageAdmin(SingletonModelAdmin):
    inlines = [CalculateurFeatureInline, MissionStatInline, LabeliseesStatInline]
    fieldsets = [
        ("Hero", {
            "fields": [
                "hero_title_1", "hero_title_2",
                "hero_subtitle",
                "hero_btn_primary", "hero_btn_secondary",
                "hero_btn_primary_link", "hero_btn_secondary_link",
            ]
        }),
        ("Section Mission", {
            "fields": [
                "mission_label", "mission_title", "mission_text",
                "mission_media_type", "mission_image", "mission_video_url",
            ]
        }),
        ("Section Partenaires", {
            "fields": [
                "partners_label", "partners_title", "partners_btn",
                "partners_box_title", "partners_box_text", 
                "partner1_title", "partner1_description",
                "partner2_title", "partner2_description",
                "partner3_title", "partner3_description",
            ]
        }),
        ("Section Labélisées", {
            "fields": [
                "labelisees_label", "labelisees_title", "labelisees_text",
                "labelisees_media_type", "labelisees_image", "labelisees_video_url",
            ]
        }),
        ("Section Calculateur", {
            "description": "Les arguments sont gérés via le tableau ci-dessous.",
            "fields": ["calculateur_title", "calculateur_subtitle", "calculateur_btn"]
        }),
    ]

class NotGuaranteedItemInline(admin.TabularInline):
    model   = NotGuaranteedItem
    fk_name = "page"
    extra   = 1
    fields  = ["label"]


@admin.register(AssociationsPage)
class AssociationsPageAdmin(SingletonModelAdmin):
    inlines = [NotGuaranteedItemInline]
    fieldsets = [
        ("En-tête", {
            "fields": ["header_title", "header_subtitle"]
        }),
        ("Section Cards", {
            "fields": [
                "cards_title", "cards_subtitle",
                "card1_icon", "card1_title", "card1_desc",
                "card2_icon", "card2_title", "card2_desc",
                "card3_icon", "card3_title", "card3_desc",
            ]
        }),
        ("Ce que nous ne garantissons pas", {
            "description": "Les éléments sont gérés via le tableau ci-dessous.",
            "fields": ["not_guaranteed_title"]
        }),
        ("Section Partenaires", {
            "fields": ["partners_label", "partners_title", "partners_btn"]
        }),
        ("FAQ", {
            "fields": ["faq_title", "faq_subtitle"]
        }),
    ]


@admin.register(ZakatPage)
class ZakatPageAdmin(SingletonModelAdmin):
    fieldsets = [
        ("Section Formule", {
            "fields": ["formule_title", "formule_subtitle"]
        }),
        ("Section Conditions", {
            "fields": [
                "conditions_title", "conditions_subtitle",
                "condition1_icon", "condition1_title", "condition1_desc",
                "condition2_icon", "condition2_title", "condition2_desc",
                "condition3_icon", "condition3_title", "condition3_desc",
            ]
        }),
        ("Section Nissab", {
            "fields": [
                "nissab_description",
                "nissab_image",
            ]
        }),
        ("Section Hawl", {
            "fields": [
                "hawl_description",
                "hawl_image",
            ]
        }),
        ("Section Pourquoi labélisées", {
            "fields": [
                "why_title", "why_subtitle",
                "why_box_title", "why_box_text",
                "why_btn_label", "why_btn_url",
                "why_card1_icon", "why_card1_title", "why_card1_desc",
                "why_card2_icon", "why_card2_title", "why_card2_desc",
                "why_card3_icon", "why_card3_title", "why_card3_desc",
            ]
        }),
        ("Section Label Zakat", {
            "fields": [
                "why_label_title", "why_label_text",
                "why_label_media_type", "why_label_image", "why_label_video_url",
                "why_label_card1_icon", "why_label_card1_title", "why_label_card1_desc",
                "why_label_card2_icon", "why_label_card2_title", "why_label_card2_desc",
                "why_label_card3_icon", "why_label_card3_title", "why_label_card3_desc",
                "why_label_card4_icon", "why_label_card4_title", "why_label_card4_desc",
            ]
        }),
        ("FAQ", {
            "fields": ["faq_title", "faq_subtitle"]
        }),
    ]


class LegalSectionInline(admin.TabularInline):
    model  = LegalSection
    extra  = 1
    fields = ["subtitle", "content"]


@admin.register(LegalPage)
class LegalPageAdmin(SingletonModelAdmin):
    inlines = [LegalSectionInline]
    fieldsets = [
        ("En-tête", {
            "fields": ["title"]
        }),
    ]


@admin.register(CalendarContent)
class CalendarContentAdmin(SingletonModelAdmin):
    fieldsets = (
        ("Page", {
            "fields": ("calendar_page_title", "calendar_page_subtitle"),
        }),
        ("InfoBox", {
            "fields": ("calendar_infobox_title", "calendar_infobox_body"),
        }),
        ("Carte Lunaire", {
            "fields": ("calendar_lunar_title", "calendar_lunar_subtitle"),
        }),
        ("Carte Solaire", {
            "fields": ("calendar_solar_title", "calendar_solar_subtitle"),
        }),
    )


@admin.register(DateContent)
class DateContentAdmin(SingletonModelAdmin):
    fieldsets = (
        ("Page", {
            "fields": ("date_page_title", "date_page_subtitle"),
        }),
        ("InfoBox", {
            "fields": ("date_infobox_title", "date_infobox_body"),
        }),
        ("Carte — Je connais ma date", {
            "fields": ("date_known_date_title", "date_known_date_subtitle"),
        }),
        ("Carte — Ramadan", {
            "fields": ("date_ramadan_title", "date_ramadan_subtitle"),
        }),
    )

@admin.register(SiteConfiguration)
class SiteConfigAdmin(admin.ModelAdmin):
    fieldsets = (
        ("Identité", {"fields": ("site_name",)}),
        ("Images",   {"fields": ("favicon", "navbar_logo", "footer_logo")}),
    )

    def has_add_permission(self, request):
        # On ne permet qu'une seule instance
        return not SiteConfiguration.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False
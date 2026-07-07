from rest_framework import serializers
from .models import (
    AboutPage, LandingPage, CalculateurFeature,
    AssociationsPage, NotGuaranteedItem, ZakatPage,
    BlogPage, DateContent, CalendarContent,
    LegalPage, LegalSection, SiteConfiguration
)

# ── Helper ────────────────────────────────────────────────────────────────────

def absolute_image_url(obj, field_name, request):
    image = getattr(obj, field_name)
    if not image:
        return None
    return request.build_absolute_uri(image.url) if request else image.url

def build_media(obj, type_field, image_field, video_field, request):
    return {
        'type':      getattr(obj, type_field),
        'image':     absolute_image_url(obj, image_field, request),
        'video_url': getattr(obj, video_field) or None,
    }

# ── AboutPage ─────────────────────────────────────────────────────────────────

class AboutPageSerializer(serializers.ModelSerializer):
    section_1_media = serializers.SerializerMethodField()
    section_2_media = serializers.SerializerMethodField()

    class Meta:
        model  = AboutPage
        fields = [
            'header_title', 'header_subtitle',
            'section_1_label', 'section_1_title', 'section_1_text', 'section_1_media',
            'cards_title', 'cards_subtitle',
            'card1_title', 'card1_desc', 'card1_icon',
            'card2_title', 'card2_desc', 'card2_icon',
            'card3_title', 'card3_desc', 'card3_icon',
            'section_2_label', 'section_2_title', 'section_2_text', 'section_2_media',
        ]

    def get_section_1_media(self, obj):
        return build_media(obj, 'section_1_media_type', 'section_1_image', 'section_1_video_url', self.context.get('request'))

    def get_section_2_media(self, obj):
        return build_media(obj, 'section_2_media_type', 'section_2_image', 'section_2_video_url', self.context.get('request'))


# ── BlogPage ──────────────────────────────────────────────────────────────────

class BlogPageSerializer(serializers.ModelSerializer):
    class Meta:
        model  = BlogPage
        fields = '__all__'


# ── LandingPage ───────────────────────────────────────────────────────────────

class CalculateurFeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model  = CalculateurFeature
        fields = ['label']

class StatSerializer(serializers.Serializer):
    number = serializers.CharField()
    label  = serializers.CharField()

class LandingPageSerializer(serializers.ModelSerializer):
    mission_media        = serializers.SerializerMethodField()
    labelisees_media     = serializers.SerializerMethodField()
    calculateur_features = CalculateurFeatureSerializer(many=True, read_only=True)
    mission_stats        = StatSerializer(many=True, read_only=True)
    labelisees_stats     = StatSerializer(many=True, read_only=True)

    class Meta:
        model  = LandingPage
        fields = [
            'hero_title_1', 'hero_title_2', 'hero_subtitle',
            'hero_btn_primary', 'hero_btn_primary_link',
            'hero_btn_secondary', 'hero_btn_secondary_link',
            'mission_label', 'mission_title', 'mission_text', 'mission_media',
            'mission_stats',
            'partners_label', 'partners_title', 'partners_btn', 'partners_box_title', 'partners_box_text',
            'partner1_title', 'partner1_description',
            'partner2_title', 'partner2_description',
            'partner3_title', 'partner3_description',
            'labelisees_label', 'labelisees_title', 'labelisees_text', 'labelisees_media',
            'labelisees_stats',
            'calculateur_title', 'calculateur_subtitle', 'calculateur_btn',
            'calculateur_features',
        ]

    def get_mission_media(self, obj):
        return build_media(obj, 'mission_media_type', 'mission_image', 'mission_video_url', self.context.get('request'))

    def get_labelisees_media(self, obj):
        return build_media(obj, 'labelisees_media_type', 'labelisees_image', 'labelisees_video_url', self.context.get('request'))

# ── AssociationsPage ──────────────────────────────────────────────────────────

class NotGuaranteedItemSerializer(serializers.ModelSerializer):
    class Meta:
        model  = NotGuaranteedItem
        fields = ['label']


class AssociationsPageSerializer(serializers.ModelSerializer):
    not_guaranteed_items = NotGuaranteedItemSerializer(many=True, read_only=True)

    class Meta:
        model  = AssociationsPage
        fields = '__all__'


# ── ZakatPage ─────────────────────────────────────────────────────────────────

class ZakatPageSerializer(serializers.ModelSerializer):
    nissab_image    = serializers.SerializerMethodField()
    hawl_image      = serializers.SerializerMethodField()
    why_label_media = serializers.SerializerMethodField()

    class Meta:
        model  = ZakatPage
        fields = [
            'formule_title', 'formule_subtitle',
            'conditions_title', 'conditions_subtitle',
            'condition1_title', 'condition1_desc', 'condition1_icon',
            'condition2_title', 'condition2_desc', 'condition2_icon',
            'condition3_title', 'condition3_desc', 'condition3_icon',
            'nissab_description', 'nissab_image',
            'hawl_description', 'hawl_image',
            'why_title', 'why_subtitle', 'why_box_title', 'why_box_text',
            'why_btn_label', 'why_btn_url',
            'why_card1_title', 'why_card1_desc', 'why_card1_icon',
            'why_card2_title', 'why_card2_desc', 'why_card2_icon',
            'why_card3_title', 'why_card3_desc', 'why_card3_icon',
            'why_label_title', 'why_label_text', 'why_label_media',
            'why_label_card1_title', 'why_label_card1_desc', 'why_label_card1_icon',
            'why_label_card2_title', 'why_label_card2_desc', 'why_label_card2_icon',
            'why_label_card3_title', 'why_label_card3_desc', 'why_label_card3_icon',
            'why_label_card4_title', 'why_label_card4_desc', 'why_label_card4_icon',
            'faq_title', 'faq_subtitle',
        ]

    def get_nissab_image(self, obj):
        return absolute_image_url(obj, 'nissab_image', self.context.get('request'))

    def get_hawl_image(self, obj):
        return absolute_image_url(obj, 'hawl_image', self.context.get('request'))

    def get_why_label_media(self, obj):
        return build_media(obj, 'why_label_media_type', 'why_label_image', 'why_label_video_url', self.context.get('request'))


# ── CalendarContent ───────────────────────────────────────────────────────────

class CalendarContentSerializer(serializers.ModelSerializer):
    class Meta:
        model  = CalendarContent
        fields = '__all__'


# ── DateContent ───────────────────────────────────────────────────────────────

class DateContentSerializer(serializers.ModelSerializer):
    class Meta:
        model  = DateContent
        fields = '__all__'


# ── LegalPage ─────────────────────────────────────────────────────────────────

class LegalSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model  = LegalSection
        fields = ['subtitle', 'content']


class LegalContentSerializer(serializers.ModelSerializer):
    sections = LegalSectionSerializer(many=True, read_only=True)

    class Meta:
        model  = LegalPage
        fields = ['title', 'sections']


# ── SiteConfiguration ─────────────────────────────────────────────────────────

class SiteConfigSerializer(serializers.ModelSerializer):
    favicon     = serializers.SerializerMethodField()
    navbar_logo = serializers.SerializerMethodField()
    footer_logo = serializers.SerializerMethodField()

    class Meta:
        model  = SiteConfiguration
        fields = ['site_name', 'favicon', 'navbar_logo', 'footer_logo']

    def get_favicon(self, obj):
        return absolute_image_url(obj, 'favicon', self.context.get('request'))

    def get_navbar_logo(self, obj):
        return absolute_image_url(obj, 'navbar_logo', self.context.get('request'))

    def get_footer_logo(self, obj):
        return absolute_image_url(obj, 'footer_logo', self.context.get('request'))
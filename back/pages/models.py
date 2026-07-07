from django.db import models
from django.core.exceptions import ValidationError
from solo.models import SingletonModel

ICON_CHOICES = [
    ("lamp",        "Lampe"),
    ("heart",       "Cœur"),
    ("handshake",   "Partenariat"),
    ("security",    "Sécurité"),
    ("developpement","Développement"),
    ("world",       "Monde"),
    ("check",       "Validation"),
    ("calendar",    "Calendrier"),
    ("clock",       "Horloge"),
    ("cond1",       "Pièces"),
    ("cond2",       "Temps"),
    ("cond3",       "Donner"),
]

MEDIA_TYPE_CHOICES = [
    ('image', 'Image'),
    ('video', 'Vidéo'),
]


class AboutPage(SingletonModel):

    header_title    = models.CharField("Titre", max_length=200, default="À propos de nous")
    header_subtitle = models.CharField("Sous-titre", max_length=300, default="Découvrez notre mission et notre équipe")

    section_1_label      = models.CharField("Label (vert)", max_length=100, default="Notre mission")
    section_1_title      = models.CharField("Titre", max_length=200, default="La plateforme de l'Humanitaire")
    section_1_text       = models.TextField("Texte", default="Lorem ipsum dolor sit amet.")
    section_1_media_type = models.CharField("Section 1 — Type de média", max_length=10, choices=MEDIA_TYPE_CHOICES, default='image')
    section_1_image      = models.ImageField("Section 1 — Image", upload_to='about/', blank=True, null=True)
    section_1_video_url  = models.URLField("Section 1 — URL vidéo", blank=True, help_text="YouTube ou Vimeo")

    cards_title    = models.CharField("Titre", max_length=200, default="Nos valeurs")
    cards_subtitle = models.TextField("Sous-titre", blank=True)
    card1_title    = models.CharField("Carte 1 — Titre", max_length=200, default="Valeur 1")
    card1_desc     = models.TextField("Carte 1 — Description", blank=True)
    card1_icon     = models.CharField("Carte 1 — Icône", max_length=50, choices=ICON_CHOICES, default="lamp")
    card2_title    = models.CharField("Carte 2 — Titre", max_length=200, default="Valeur 2")
    card2_desc     = models.TextField("Carte 2 — Description", blank=True)
    card2_icon     = models.CharField("Carte 2 — Icône", max_length=50, choices=ICON_CHOICES, default="lamp")
    card3_title    = models.CharField("Carte 3 — Titre", max_length=200, default="Valeur 3")
    card3_desc     = models.TextField("Carte 3 — Description", blank=True)
    card3_icon     = models.CharField("Carte 3 — Icône", max_length=50, choices=ICON_CHOICES, default="lamp")

    section_2_label      = models.CharField("Label (vert)", max_length=100, default="Nos engagements")
    section_2_title      = models.CharField("Titre", max_length=200, default="Associations labélisées à la Zakat")
    section_2_text       = models.TextField("Texte", default="Lorem ipsum dolor sit amet.")
    section_2_media_type = models.CharField("Section 2 — Type de média", max_length=10, choices=MEDIA_TYPE_CHOICES, default='image')
    section_2_image      = models.ImageField("Section 2 — Image", upload_to='about/', blank=True, null=True)
    section_2_video_url  = models.URLField("Section 2 — URL vidéo", blank=True, help_text="YouTube ou Vimeo")


    class Meta:
        verbose_name = "Page — À propos"

    def __str__(self):
        return "Page À propos"


class BlogPage(SingletonModel):

    title    = models.CharField("Titre", max_length=200, default="Notre blog")
    subtitle = models.CharField("Sous-titre", max_length=300, default="Découvrez nos articles")

    class Meta:
        verbose_name = "Page — Blog"

    def __str__(self):
        return "Page Blog"

class LandingPage(SingletonModel):

    # Hero
    hero_title_1       = models.CharField("Titre ligne 1", max_length=200, default="Purifiez vos biens,")
    hero_title_2       = models.CharField("Titre ligne 2 (dégradé)", max_length=200, default="Illuminez des vies")
    hero_subtitle      = models.TextField("Sous-titre", default="Lorem ipsum dolor sit amet, consectetur adipiscing elit.")
    hero_btn_primary   = models.CharField("Bouton principal", max_length=100, default="Calculer ma Zakat")
    hero_btn_secondary = models.CharField("Bouton secondaire", max_length=100, default="En savoir plus")
    hero_btn_primary_link   = models.CharField("Bouton principal — Lien", max_length=200, default="/calculateur-de-zakat", blank=True)
    hero_btn_secondary_link = models.CharField("Bouton secondaire — Lien", max_length=200, default="/a-propos", blank=True)

    # Mission
    mission_label      = models.CharField("Label (vert)", max_length=100, default="Notre mission")
    mission_title      = models.CharField("Titre", max_length=200, default="La plateforme de l'Humanitaire")
    mission_text       = models.TextField("Texte", default="Lorem ipsum dolor sit amet.")
    mission_media_type = models.CharField("Mission — Type de média", max_length=10, choices=MEDIA_TYPE_CHOICES, default='image')
    mission_image      = models.ImageField("Mission — Image", upload_to='landing/', blank=True, null=True)
    mission_video_url  = models.URLField("Mission — URL vidéo", blank=True, help_text="YouTube ou Vimeo")

    # Partenaires
    partners_label       = models.CharField("Label (vert)", max_length=100, default="Nos partenaires")
    partners_title       = models.CharField("Titre", max_length=200, default="Associations engagées vers L'excellence")
    partners_box_title   = models.CharField("Box — Titre", max_length=200, default="", blank=True)
    partners_box_text    = models.TextField("Box — Texte", default="", blank=True)
    partners_btn         = models.CharField("Bouton", max_length=100, default="Consulter la liste des associations")
    partner1_title       = models.CharField("Carte 1 — Titre", max_length=200, default="Titre")
    partner1_description = models.TextField("Carte 1 — Description", blank=True)
    partner2_title       = models.CharField("Carte 2 — Titre", max_length=200, default="Titre")
    partner2_description = models.TextField("Carte 2 — Description", blank=True)
    partner3_title       = models.CharField("Carte 3 — Titre", max_length=200, default="Titre")
    partner3_description = models.TextField("Carte 3 — Description", blank=True)

    # Labélisées
    labelisees_label      = models.CharField("Label (vert)", max_length=100, default="Versez votre Zakat en toute sérénité")
    labelisees_title      = models.CharField("Titre", max_length=200, default="Associations labélisées à la Zakat")
    labelisees_text       = models.TextField("Texte", default="Lorem ipsum dolor sit amet.")
    labelisees_media_type = models.CharField("Labélisées — Type de média", max_length=10, choices=MEDIA_TYPE_CHOICES, default='image')
    labelisees_image      = models.ImageField("Labélisées — Image", upload_to='landing/', blank=True, null=True)
    labelisees_video_url  = models.URLField("Labélisées — URL vidéo", blank=True, help_text="YouTube ou Vimeo")

    # Calculateur
    calculateur_title    = models.CharField("Section Calculateur — Titre", max_length=200, default="Calculez votre Zakat")
    calculateur_subtitle = models.CharField("Section Calculateur — Sous-titre", max_length=200, default="Estimez le montant de votre Zakat en quelques clics")
    calculateur_btn      = models.CharField("Section Calculateur — Bouton", max_length=100, default="Accéder au calculateur")

    class Meta:
        verbose_name = "Page — Accueil"

    def __str__(self):
        return "Accueil"


class MissionStat(models.Model):
    landing_page = models.ForeignKey(LandingPage, on_delete=models.CASCADE, related_name='mission_stats')
    number       = models.CharField("Chiffre", max_length=20)
    label        = models.CharField("Label", max_length=100)

    class Meta:
        verbose_name = "Statistique Mission"

    def __str__(self):
        return f"{self.number} — {self.label}"


class LabeliseesStat(models.Model):
    landing_page = models.ForeignKey(LandingPage, on_delete=models.CASCADE, related_name='labelisees_stats')
    number       = models.CharField("Chiffre", max_length=20)
    label        = models.CharField("Label", max_length=100)

    class Meta:
        verbose_name = "Statistique Labélisées"

    def __str__(self):
        return f"{self.number} — {self.label}"


class CalculateurFeature(models.Model):
    landing_page = models.ForeignKey(LandingPage, on_delete=models.CASCADE, related_name='calculateur_features')
    label        = models.CharField("Argument", max_length=200)

    class Meta:
        verbose_name = "Argument calculateur"

    def __str__(self):
        return self.label

class CalculateurFeature(models.Model):
    landing_page = models.ForeignKey(LandingPage, on_delete=models.CASCADE, related_name='calculateur_features')
    label        = models.CharField("Argument", max_length=200)

    class Meta:
        verbose_name = "Argument calculateur"

    def __str__(self):
        return self.label


class AssociationsPage(SingletonModel):

    header_title    = models.CharField("Titre", max_length=200, default="Nos associations partenaires")
    header_subtitle = models.CharField("Sous-titre", max_length=300, default="")

    cards_title    = models.CharField("Titre cards", max_length=200, default="Qu'est ce qu'une association engagée vers l'excellence ?")
    cards_subtitle = models.TextField("Sous-titre cards", blank=True)
    card1_title    = models.CharField("Carte 1 — Titre", max_length=200, default="Porteuse de projets à impact")
    card1_desc     = models.TextField("Carte 1 — Description", blank=True)
    card1_icon     = models.CharField("Carte 1 — Icône", max_length=50, choices=ICON_CHOICES, default="lamp")
    card2_title    = models.CharField("Carte 2 — Titre", max_length=200, default="Avec la volonté d'agir avec Ihsan")
    card2_desc     = models.TextField("Carte 2 — Description", blank=True)
    card2_icon     = models.CharField("Carte 2 — Icône", max_length=50, choices=ICON_CHOICES, default="heart")
    card3_title    = models.CharField("Carte 3 — Titre", max_length=200, default="Outillée et accompagnée")
    card3_desc     = models.TextField("Carte 3 — Description", blank=True)
    card3_icon     = models.CharField("Carte 3 — Icône", max_length=50, choices=ICON_CHOICES, default="handshake")

    not_guaranteed_title = models.CharField("Titre 'Ce que nous ne garantissons pas'", max_length=200, default="Ce que nous ne garantissons pas de leurs projets")

    partners_label = models.CharField("Label partenaires", max_length=100, default="Nos partenaires")
    partners_title = models.CharField("Titre partenaires", max_length=200, default="Trouvez l'association qui vous correspond")
    partners_btn   = models.CharField("Bouton partenaires", max_length=100, default="Consulter la liste des associations")

    faq_title    = models.CharField("FAQ — Titre", max_length=200, default="Questions fréquentes")
    faq_subtitle = models.TextField("FAQ — Sous-titre", default="Vous avez des questions ? Nous avons les réponses.")

    class Meta:
        verbose_name = "Page — Associations"

    def __str__(self):
        return "Page Associations"


class NotGuaranteedItem(models.Model):
    page  = models.ForeignKey(AssociationsPage, on_delete=models.CASCADE, related_name='not_guaranteed_items')
    label = models.CharField("Élément", max_length=200)

    class Meta:
        verbose_name = "Élément 'non garanti'"

    def __str__(self):
        return self.label


class ZakatPage(SingletonModel):

    # Formule
    formule_title    = models.CharField("Formule — Titre", max_length=200, default="")
    formule_subtitle = models.TextField("Formule — Sous-titre", blank=True)

    # Conditions
    conditions_title    = models.CharField("Conditions — Titre", max_length=200, default="Les conditions nécessaires")
    conditions_subtitle = models.TextField("Conditions — Sous-titre", blank=True)
    condition1_title    = models.CharField("Condition 1 — Titre", max_length=200, default="Condition 1")
    condition1_desc     = models.TextField("Condition 1 — Description", blank=True)
    condition1_icon     = models.CharField("Condition 1 — Icône", max_length=50, choices=ICON_CHOICES, default="cond1")
    condition2_title    = models.CharField("Condition 2 — Titre", max_length=200, default="Condition 2")
    condition2_desc     = models.TextField("Condition 2 — Description", blank=True)
    condition2_icon     = models.CharField("Condition 2 — Icône", max_length=50, choices=ICON_CHOICES, default="cond2")
    condition3_title    = models.CharField("Condition 3 — Titre", max_length=200, default="Condition 3")
    condition3_desc     = models.TextField("Condition 3 — Description", blank=True)
    condition3_icon     = models.CharField("Condition 3 — Icône", max_length=50, choices=ICON_CHOICES, default="cond3")

    # Nissab
    nissab_description = models.TextField("Nissab — Description", blank=True)
    nissab_image       = models.ImageField("Nissab — Image", upload_to='calculator/', blank=True, null=True)
    
    # Hawl
    hawl_description = models.TextField("Hawl — Description", blank=True)
    hawl_image       = models.ImageField("Hawl — Image", upload_to='calculator/', blank=True, null=True)
    
    # WhyLabelisees
    why_title      = models.CharField("Pourquoi — Titre", max_length=200, default="Versez votre Zakat à des associations labélisées")
    why_subtitle   = models.TextField("Pourquoi — Sous-titre", blank=True)
    why_box_title  = models.CharField("Pourquoi — Box titre", max_length=200, default="Pourquoi choisir une association labélisée pour votre Zakat ?")
    why_box_text   = models.TextField("Pourquoi — Box texte", blank=True)
    why_btn_label  = models.CharField("Pourquoi — Bouton label", max_length=100, default="Verser ma Zakat à une association labélisée")
    why_btn_url    = models.URLField("Pourquoi — Lien du site Label Zakat", blank=True)
    why_card1_title = models.CharField("Pourquoi Carte 1 — Titre", max_length=200, default="")
    why_card1_desc  = models.TextField("Pourquoi Carte 1 — Description", blank=True)
    why_card1_icon  = models.CharField("Pourquoi Carte 1 — Icône", max_length=50, choices=ICON_CHOICES, default="security")
    why_card2_title = models.CharField("Pourquoi Carte 2 — Titre", max_length=200, default="")
    why_card2_desc  = models.TextField("Pourquoi Carte 2 — Description", blank=True)
    why_card2_icon  = models.CharField("Pourquoi Carte 2 — Icône", max_length=50, choices=ICON_CHOICES, default="developpement")
    why_card3_title = models.CharField("Pourquoi Carte 3 — Titre", max_length=200, default="")
    why_card3_desc  = models.TextField("Pourquoi Carte 3 — Description", blank=True)
    why_card3_icon  = models.CharField("Pourquoi Carte 3 — Icône", max_length=50, choices=ICON_CHOICES, default="world")

    why_label_title       = models.CharField("Pourquoi Label — Titre", max_length=200, default="Comment est attribué le label Zakat LPH ?")
    why_label_text        = models.TextField("Pourquoi Label — Texte", blank=True)
    why_label_media_type  = models.CharField("Pourquoi Label — Type de média", max_length=10, choices=MEDIA_TYPE_CHOICES, default='image')
    why_label_image       = models.ImageField("Pourquoi Label — Image", upload_to='calculator/', blank=True, null=True)
    why_label_video_url   = models.URLField("Pourquoi Label — URL vidéo", blank=True, help_text="YouTube ou Vimeo")
    why_label_card1_title = models.CharField("Pourquoi Label Carte 1 — Titre", max_length=200, default="")
    why_label_card1_desc  = models.TextField("Pourquoi Label Carte 1 — Description", blank=True)
    why_label_card1_icon  = models.CharField("Label Carte 1 — Icône", max_length=50, choices=ICON_CHOICES, default="world")
    why_label_card2_title = models.CharField("Pourquoi Label Carte 2 — Titre", max_length=200, default="")
    why_label_card2_desc  = models.TextField("Pourquoi Label Carte 2 — Description", blank=True)
    why_label_card2_icon  = models.CharField("Label Carte 2 — Icône", max_length=50, choices=ICON_CHOICES, default="world")
    why_label_card3_title = models.CharField("Pourquoi Label Carte 3 — Titre", max_length=200, default="")
    why_label_card3_desc  = models.TextField("Pourquoi Label Carte 3 — Description", blank=True)
    why_label_card3_icon  = models.CharField("Label Carte 3 — Icône", max_length=50, choices=ICON_CHOICES, default="world")
    why_label_card4_title = models.CharField("Pourquoi Label Carte 4 — Titre", max_length=200, default="")
    why_label_card4_desc  = models.TextField("Pourquoi Label Carte 4 — Description", blank=True)
    why_label_card4_icon  = models.CharField("Label Carte 4 — Icône", max_length=50, choices=ICON_CHOICES, default="world")

    # FAQ
    faq_title    = models.CharField("FAQ — Titre", max_length=200, default="Questions fréquentes")
    faq_subtitle = models.TextField("FAQ — Sous-titre", default="Vous avez des questions ? Nous avons les réponses.")

    class Meta:
        verbose_name = "Page — Zakat"

    def __str__(self):
        return "Page Zakat"


class LegalPage(SingletonModel):
    title = models.CharField("Titre", max_length=200, default="Mentions légales")

    class Meta:
        verbose_name = "Page — Mentions légales"

    def __str__(self):
        return "Page Mentions légales"


class LegalSection(models.Model):
    page     = models.ForeignKey(LegalPage, on_delete=models.CASCADE, related_name='sections')
    subtitle = models.CharField("Sous-titre", max_length=200)
    content  = models.TextField("Contenu", help_text="Séparez les paragraphes par une ligne vide.")

    class Meta:
        verbose_name = "Section"

    def __str__(self):
        return self.subtitle


class CalendarContent(SingletonModel):

    calendar_page_title    = models.CharField("Calendrier — Titre", max_length=255, default="Comment souhaitez-vous calculer votre Hawl ?")
    calendar_page_subtitle = models.TextField("Calendrier — Sous-titre", default="Choisissez entre le calendrier lunaire islamique ou le calendrier solaire.")

    calendar_infobox_title = models.CharField("Calendrier — InfoBox titre", max_length=255, default="Quelle est la différence ?")
    calendar_infobox_body  = models.TextField("Calendrier — InfoBox corps (HTML)", default="L'<strong>année lunaire (islamique)</strong> est environ 11 jours plus courte que l'année solaire. Cela signifie que votre anniversaire de Zakat tombera à une date solaire différente chaque année.")

    calendar_lunar_title    = models.CharField("Calendrier — Carte Lunaire titre", max_length=255, default="Année Lunaire")
    calendar_lunar_subtitle = models.TextField("Calendrier — Carte Lunaire sous-titre", default="Utilise le calendrier Hijri (~354 jours). Votre date anniversaire avance chaque année solaire.\n\nTaux de Zakat : 2,5%")

    calendar_solar_title    = models.CharField("Calendrier — Carte Solaire titre", max_length=255, default="Année Solaire")
    calendar_solar_subtitle = models.TextField("Calendrier — Carte Solaire sous-titre", default="Utilise le calendrier standard de 365 jours. Votre anniversaire reste à la même date chaque année.\n\nTaux de Zakat : 2,577%")

    class Meta:
        verbose_name = "Calculateur — Calendrier"

    def __str__(self):
        return "Calculateur Zakat — Calendrier"


class DateContent(SingletonModel):

    date_page_title    = models.CharField("Date — Titre", max_length=255, default="Quelle est votre anniversaire de Zakat ?")
    date_page_subtitle = models.TextField("Date — Sous-titre", default="Il s'agit de votre date Hawl — le moment où votre richesse a atteint le Nissab.")

    date_infobox_title = models.CharField("Date — InfoBox titre", max_length=255, default="Qu'est-ce que le Hawl ?")
    date_infobox_body  = models.TextField("Date — InfoBox corps", default="Le Hawl correspond à l'année qui doit s'écouler à partir du moment où votre richesse a atteint le Nissab.")

    date_known_date_title    = models.CharField("Date — Carte 'Je connais' titre", max_length=255, default="Je connais ma date de Hawl")
    date_known_date_subtitle = models.TextField("Date — Carte 'Je connais' sous-titre", default="Sélectionnez la date précise de votre choix.")

    date_ramadan_title    = models.CharField("Date — Carte Ramadan titre", max_length=255, default="Début du Ramadan")
    date_ramadan_subtitle = models.TextField("Date — Carte Ramadan sous-titre", default="J'utilise le début du Ramadan comme date anniversaire.")

    class Meta:
        verbose_name = "Calculateur — Date"

    def __str__(self):
        return "Calculateur Zakat — Date"


class SiteConfiguration(models.Model):
    site_name   = models.CharField(max_length=255, default="La plateforme de l'humanitaire")
    favicon     = models.ImageField(upload_to="site/", blank=True, null=True)
    navbar_logo = models.ImageField(upload_to="site/", blank=True, null=True)
    footer_logo = models.ImageField(upload_to="site/", blank=True, null=True)

    class Meta:
        verbose_name = "Configuration du site"

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        pass  # empêche la suppression

    @classmethod
    def get_solo(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj

    def __str__(self):
        return self.site_name
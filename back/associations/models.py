from django.db import models
from django.core.exceptions import ValidationError


class DomaineIntervention(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name

class Territoire(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name

class Association(models.Model):

    nom = models.CharField(max_length=255, unique=True)

    domaine_intervention = models.ForeignKey(
        DomaineIntervention,
        on_delete=models.PROTECT,
        related_name="associations"
    )

    lieu = models.CharField(max_length=255)

    description = models.TextField()

    pays_intervention = models.IntegerField()

    fondee = models.DateField()

    partenaire_depuis = models.DateField()

    recu_fiscal = models.BooleanField(default=False)

    discover_url = models.URLField(blank=True, null=True)

    territoires = models.ManyToManyField(
        Territoire,
        related_name="associations",
        blank=True
    )

    site_url = models.URLField()

    logo = models.ImageField(upload_to="associations/", blank=True, null=True)

    def clean(self):
        if self.fondee >= self.partenaire_depuis:
            raise ValidationError(
                {"partenaire_depuis": "partenaire_depuis must be after fondee"}
            )

    def __str__(self):
        return self.nom
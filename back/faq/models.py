from django.db import models

class FAQZakat(models.Model):
    question = models.CharField(max_length=500)
    reponse = models.TextField()
    ordre_affichage = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["ordre_affichage"]

    def __str__(self):
        return self.question


class FAQAssociation(models.Model):
    question = models.CharField(max_length=500)
    reponse = models.TextField()
    ordre_affichage = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["ordre_affichage"]

    def __str__(self):
        return self.question
from django.db import models

class ClicTracking(models.Model):
 
    event = models.CharField(max_length=100, db_index=True)
    meta  = models.JSONField(default=dict, blank=True)
 
    date = models.DateTimeField(db_index=True)
 
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(blank=True, default="")
 
    class Meta:
        ordering       = ["-date"]
        verbose_name   = "Clic Liens"
        verbose_name_plural = "Clics Liens"
 
    def __str__(self):
        return f"{self.event} — {self.date:%Y-%m-%d %H:%M}"


class HistoriqueZakat(models.Model):
    zakat_due = models.DecimalField(max_digits=12, decimal_places=2, verbose_name="Zakat à payer (€)")
    is_zakat_due = models.BooleanField(verbose_name="Zakat due ?")
    net_wealth = models.DecimalField(max_digits=12, decimal_places=2, verbose_name="Richesse nette (€)")
    total_assets = models.DecimalField(max_digits=12, decimal_places=2, verbose_name="Total des biens (€)")
    total_debts = models.DecimalField(max_digits=12, decimal_places=2, verbose_name="Total des dettes (€)")
    nisab_type = models.CharField(max_length=10, verbose_name="Type de Nissab")
    nisab_threshold = models.DecimalField(max_digits=12, decimal_places=2, verbose_name="Seuil du Nissab (€)")
    cree_le = models.DateTimeField(auto_now_add=True, verbose_name="Date et heure du calcul")

    class Meta:
        ordering = ["-cree_le"]
        verbose_name = "Historique Zakat"
        verbose_name_plural = "Historiques Zakat"

    def __str__(self):
        statut = "Zakat dû" if self.is_zakat_due else "Pas de Zakat dû"
        nissab_type = "Argent" if self.nisab_type == "silver" else "Or"
        return f"{statut} — {self.zakat_due} € — {self.cree_le.strftime('%d/%m/%Y à %H:%M')}"
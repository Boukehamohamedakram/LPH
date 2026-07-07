from django.urls import re_path
from .views import (
    CalculerZakatTrackingView,
    VerserApresCalculTrackingView,
    ConsulterAssociationsTrackingView,
    HistoriqueSummaryView,
    HistoriqueDashboardView,
    HistoriqueZakatView,
    VisiterSiteAssociationTrackingView,
    JeDonneAssociationTrackingView,
    HistoriqueRecentActionsView,
)

urlpatterns = [
    re_path(r"^calculer-zakat/?$", CalculerZakatTrackingView.as_view(), name="historique-click-calculer-zakat"),
    re_path(r"^verser-apres-calcul/?$", VerserApresCalculTrackingView.as_view(), name="historique-click-verser-apres-calcul"),
    re_path(r"^consulter-associations/?$", ConsulterAssociationsTrackingView.as_view(), name="historique-click-consulter-associations"),
    re_path(r"^zakat/?$", HistoriqueZakatView.as_view(), name="historique-resultat-zakat"),
    re_path(r"^visiter-site-association/?$", VisiterSiteAssociationTrackingView.as_view()),
    re_path(r"^je-donne-association/?$", JeDonneAssociationTrackingView.as_view()),
    re_path(r"^summary/?$", HistoriqueSummaryView.as_view()),
    re_path(r"^dashboard/?$", HistoriqueDashboardView.as_view()),
    re_path(r"^recent-actions/?$", HistoriqueRecentActionsView.as_view()),
]
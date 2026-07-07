from rest_framework.views import APIView
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.authentication import BaseAuthentication

from .models import ClicTracking, HistoriqueZakat
from django.db.models import Count
from django.db.models.functions import TruncDate
from associations.models import Association, DomaineIntervention, Territoire


import logging

logger = logging.getLogger(__name__)


def _now_paris():
    from django.utils import timezone
    return timezone.now()


def _enregistrer_clic(event: str, request: Request) -> None:
    """Factorise la création d'un ClicTracking."""
    meta = request.data.get("meta", {})
    ClicTracking.objects.create(
        event=event,
        meta=meta if isinstance(meta, dict) else {},
        ip_address=request.META.get("REMOTE_ADDR"),
        user_agent=request.META.get("HTTP_USER_AGENT", ""),
        date=_now_paris(),
    )


class CalculerZakatTrackingView(APIView):
    """POST /api/historique/calculer-zakat"""
    authentication_classes = [] 
    permission_classes = [AllowAny]

    def post(self, request: Request) -> Response:
        try:
            _enregistrer_clic("lien_calculer_zakat_homepage", request)
            logger.info("Clic enregistré — lien_calculer_zakat_homepage")
            return Response({"statut": "ok"}, status=status.HTTP_201_CREATED)
        except Exception as e:
            logger.error(f"Erreur calculer-zakat : {e}")
            return Response({"statut": "erreur", "detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class VerserApresCalculTrackingView(APIView):
    """POST /api/historique/verser-apres-calcul"""
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request: Request) -> Response:
        try:
            _enregistrer_clic("lien_voir_associations_result", request)
            logger.info("Clic enregistré — lien_voir_associations_result")
            return Response({"statut": "ok"}, status=status.HTTP_201_CREATED)
        except Exception as e:
            logger.error(f"Erreur verser-apres-calcul : {e}")
            return Response({"statut": "erreur", "detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class ConsulterAssociationsTrackingView(APIView):
    """POST /api/historique/consulter-associations"""
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request: Request) -> Response:
        try:
            _enregistrer_clic("lien_voir_partenaires_homepage", request)
            logger.info("Clic enregistré — lien_voir_partenaires_homepage")
            return Response({"statut": "ok"}, status=status.HTTP_201_CREATED)
        except Exception as e:
            logger.error(f"Erreur consulter-associations : {e}")
            return Response({"statut": "erreur", "detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class VisiterSiteAssociationTrackingView(APIView):
    """POST /api/historique/visiter-site-association"""
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request: Request) -> Response:
        try:
            _enregistrer_clic("lien_visiter_site_association", request)
            logger.info("Clic enregistré — lien_visiter_site_association")
            return Response({"statut": "ok"}, status=status.HTTP_201_CREATED)
        except Exception as e:
            logger.error(f"Erreur visiter-site-association : {e}")
            return Response({"statut": "erreur", "detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class JeDonneAssociationTrackingView(APIView):
    """POST /api/historique/je-donne-association"""
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request: Request) -> Response:
        try:
            _enregistrer_clic("je_donne_association", request)
            logger.info("Clic enregistré — je_donne_association")
            return Response({"statut": "ok"}, status=status.HTTP_201_CREATED)
        except Exception as e:
            logger.error(f"Erreur je-donne-association : {e}")
            return Response({"statut": "erreur", "detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class HistoriqueSummaryView(APIView):
    """GET /api/historique/summary"""
    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request: Request) -> Response:
        donations = ClicTracking.objects.filter(event="je_donne_association").count()
        visits = ClicTracking.objects.filter(event="lien_visiter_site_association").count()
        consults = ClicTracking.objects.filter(event="lien_voir_partenaires_homepage").count()
        total_clicks = ClicTracking.objects.count()

        return Response(
            {
                "total_donations": donations,
                "total_visits": visits,
                "total_consults": consults,
                "total_clicks": total_clicks,
            },
            status=status.HTTP_200_OK,
        )


class HistoriqueRecentActionsView(APIView):
    """GET /api/historique/recent-actions"""
    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request: Request) -> Response:
        recent = ClicTracking.objects.order_by("-date")[:8]
        data = [
            {
                "event": item.event,
                "date": item.date.isoformat(),
                "meta": item.meta,
                "ip_address": item.ip_address,
                "user_agent": item.user_agent,
            }
            for item in recent
        ]
        return Response({"recent_actions": data}, status=status.HTTP_200_OK)


class HistoriqueDashboardView(APIView):
    """GET /api/historique/dashboard/  — return detailed dashboard stats as JSON"""
    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request: Request) -> Response:
        # read filters
        selected_assoc = request.GET.get('association_id')
        selected_territory = request.GET.get('territory_id')
        selected_domain = request.GET.get('domain_id')
        selected_recu = request.GET.get('recu')
        start_date = request.GET.get('start_date')
        end_date = request.GET.get('end_date')

        associations = Association.objects.all().order_by('nom')
        domains = DomaineIntervention.objects.all().order_by('name')
        territories = Territoire.objects.all().order_by('name')
        associations_empty = not associations.exists()
        has_association_records = not associations_empty

        if selected_assoc and not associations_empty:
            associations = associations.filter(id=selected_assoc)
        if selected_territory and not associations_empty:
            associations = associations.filter(territoires__id=selected_territory)
        if selected_domain and not associations_empty:
            associations = associations.filter(domaine_intervention__id=selected_domain)
        if selected_recu in ['yes', 'no'] and not associations_empty:
            associations = associations.filter(recu_fiscal=(selected_recu == 'yes'))

        assoc_ids = list(associations.values_list('id', flat=True))
        qs = ClicTracking.objects.filter(event='je_donne_association')
        if start_date:
            qs = qs.filter(date__date__gte=start_date)
        if end_date:
            qs = qs.filter(date__date__lte=end_date)

        # apply filters using meta when association records aren't available
        selected_assoc_id = None
        if selected_assoc:
            try:
                selected_assoc_id = int(selected_assoc)
            except ValueError:
                selected_assoc_id = None

        if assoc_ids:
            qs = qs.filter(meta__association_id__in=assoc_ids)
        elif any([selected_assoc, selected_territory, selected_domain, selected_recu]):
            if selected_assoc_id is not None:
                qs = qs.filter(meta__association_id=selected_assoc_id)
            if selected_domain:
                domain_name = domains.filter(id=selected_domain).values_list('name', flat=True).first()
                if domain_name:
                    qs = qs.filter(meta__association_domaine=domain_name)
            if selected_territory:
                territory_name = territories.filter(id=selected_territory).values_list('name', flat=True).first()
                if territory_name:
                    qs = qs.filter(meta__association_territoires__contains=[territory_name])
            if selected_recu in ['yes', 'no']:
                qs = qs.filter(meta__association_recu_fiscal=(selected_recu == 'yes'))

        # totals
        total_events = qs.count()
        total_amount = sum(int(item.meta.get('amount') or 0) for item in qs)

        period_stats = list(
            qs.annotate(day=TruncDate('date'))
              .values('day')
              .annotate(count=Count('id'))
              .order_by('day')
        )

        # association breakdown
        association_stats = []
        association_meta = (
            qs.values('meta__association_id', 'meta__association_name')
              .annotate(count=Count('id'))
              .order_by('-count')
        )
        for row in association_meta:
            association_id = row.get('meta__association_id')
            association_name = row.get('meta__association_name') or f"Association #{association_id}"
            association_qs = qs.filter(meta__association_id=association_id)
            association_stats.append({
                'association_id': association_id,
                'association_name': association_name,
                'count': association_qs.count(),
                'amount': sum(int(item.meta.get('amount') or 0) for item in association_qs),
            })

        # domain & territory & recu
        domain_stats = []
        for domain in domains:
            if has_association_records:
                domain_assoc_ids = list(associations.filter(domaine_intervention=domain).values_list('id', flat=True))
                domain_count = qs.filter(meta__association_id__in=domain_assoc_ids).count() if domain_assoc_ids else 0
            else:
                domain_count = qs.filter(meta__association_domaine=domain.name).count()
            domain_stats.append({'domain': domain.name, 'count': domain_count})

        territory_stats = []
        for territory in territories:
            if has_association_records:
                territory_assoc_ids = list(associations.filter(territoires=territory).values_list('id', flat=True))
                territory_count = qs.filter(meta__association_id__in=territory_assoc_ids).count() if territory_assoc_ids else 0
            else:
                territory_count = qs.filter(meta__association_territoires__contains=[territory.name]).count()
            territory_stats.append({'territory': territory.name, 'count': territory_count})

        if has_association_records:
            recu_stats = [
                {
                    'label': 'Avec reçu fiscal',
                    'count': qs.filter(meta__association_id__in=list(associations.filter(recu_fiscal=True).values_list('id', flat=True))).count(),
                },
                {
                    'label': 'Sans reçu fiscal',
                    'count': qs.filter(meta__association_id__in=list(associations.filter(recu_fiscal=False).values_list('id', flat=True))).count(),
                },
            ]
        else:
            recu_stats = [
                {
                    'label': 'Avec reçu fiscal',
                    'count': qs.filter(meta__association_recu_fiscal=True).count(),
                },
                {
                    'label': 'Sans reçu fiscal',
                    'count': qs.filter(meta__association_recu_fiscal=False).count(),
                },
            ]

        # compute pct values
        max_assoc_count = max((row['count'] for row in association_stats), default=1)
        max_domain_count = max((row['count'] for row in domain_stats), default=1)
        max_territory_count = max((row['count'] for row in territory_stats), default=1)
        max_period_count = max((row['count'] for row in period_stats), default=1)
        max_recu_count = max((row['count'] for row in recu_stats), default=1)

        for row in association_stats:
            row['pct'] = int(row['count'] / max_assoc_count * 100) if max_assoc_count else 0
        for row in domain_stats:
            row['pct'] = int(row['count'] / max_domain_count * 100) if max_domain_count else 0
        for row in territory_stats:
            row['pct'] = int(row['count'] / max_territory_count * 100) if max_territory_count else 0
        for row in period_stats:
            row['pct'] = int(row['count'] / max_period_count * 100) if max_period_count else 0
        for row in recu_stats:
            row['pct'] = int(row['count'] / max_recu_count * 100) if max_recu_count else 0

        payload = {
            'total_events': total_events,
            'total_amount': total_amount,
            'association_stats': association_stats,
            'domain_stats': domain_stats,
            'territory_stats': territory_stats,
            'recu_stats': recu_stats,
            'period_stats': period_stats,
        }

        return Response(payload, status=status.HTTP_200_OK)


class HistoriqueZakatView(APIView):
    """POST /api/historique/zakat"""
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request: Request) -> Response:
        try:
            donnees = request.data
            HistoriqueZakat.objects.create(
                zakat_due=donnees.get("zakat_due", 0),
                is_zakat_due=donnees.get("is_zakat_due", False),
                net_wealth=donnees.get("net_wealth", 0),
                total_assets=donnees.get("total_assets", 0),
                total_debts=donnees.get("total_debts", 0),
                nisab_type=donnees.get("nisab_type", ""),
                nisab_threshold=donnees.get("nisab_threshold", 0),
            )
            logger.info(f"Calcul Zakat enregistré — montant : {donnees.get('zakat_due', 0)} €")
            return Response({"statut": "ok"}, status=status.HTTP_201_CREATED)
        except Exception as e:
            logger.error(f"Erreur enregistrement Zakat : {e}")
            return Response({"statut": "erreur", "detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
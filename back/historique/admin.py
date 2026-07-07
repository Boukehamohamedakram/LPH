# ─────────────────────────────────────────────────────────────
#  historique/admin.py
# ─────────────────────────────────────────────────────────────
 
from types import SimpleNamespace

from django.contrib import admin
from django.http import HttpRequest
from django.template.response import TemplateResponse
from django.urls import path
from django.db.models import Count
from django.db.models.functions import TruncDate

from .models import ClicTracking, HistoriqueZakat
from associations.models import Association, DomaineIntervention, Territoire


# ── ClicTracking ──────────────────────────────────────────────
 
@admin.register(ClicTracking)
class ClicTrackingAdmin(admin.ModelAdmin):
 
    list_display   = ("event", "date", "meta_summary")
    list_filter    = ("event",)
    ordering       = ("-date",)
    date_hierarchy = "date"

    change_list_template = "admin/historique/clictracking/change_list.html"
    readonly_fields = ("event", "date", "meta_summary")
    fields          = ("event", "date", "meta_summary")

    def get_urls(self):
        urls = super().get_urls()
        custom_urls = [
            path('dashboard/', self.admin_site.admin_view(self.dashboard_view), name='historique_clictracking_dashboard'),
        ]
        return custom_urls + urls

    def dashboard_view(self, request):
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

        if associations_empty:
            associations = []
            for row in qs.values('meta__association_id', 'meta__association_name').annotate(count=Count('id')).order_by('-count'):
                association_id = row['meta__association_id']
                association_name = row.get('meta__association_name') or f"Association #{association_id}"
                associations.append(SimpleNamespace(id=association_id, nom=association_name))

        total_events = qs.count()
        total_amount = sum(int(item.meta.get('amount') or 0) for item in qs)

        period_stats = list(
            qs.annotate(day=TruncDate('date'))
              .values('day')
              .annotate(count=Count('id'))
              .order_by('day')
        )

        association_stats = []
        association_meta = (
            qs.values('meta__association_id', 'meta__association_name')
              .annotate(count=Count('id'))
              .order_by('-count')
        )
        for row in association_meta:
            association_id = row['meta__association_id']
            association_name = row.get('meta__association_name') or f"Association #{association_id}"
            association_obj = Association.objects.filter(id=association_id).first()
            association_qs = qs.filter(meta__association_id=association_id)
            association_stats.append({
                'association': association_obj,
                'association_name': association_name,
                'count': association_qs.count(),
                'amount': sum(int(item.meta.get('amount') or 0) for item in association_qs),
            })

        domain_stats = []
        for domain in domains:
            if has_association_records:
                domain_assoc_ids = list(associations.filter(domaine_intervention=domain).values_list('id', flat=True))
                domain_count = qs.filter(meta__association_id__in=domain_assoc_ids).count() if domain_assoc_ids else 0
            else:
                domain_count = qs.filter(meta__association_domaine=domain.name).count()
            domain_stats.append({'domain': domain, 'count': domain_count})

        territory_stats = []
        for territory in territories:
            if has_association_records:
                territory_assoc_ids = list(associations.filter(territoires=territory).values_list('id', flat=True))
                territory_count = qs.filter(meta__association_id__in=territory_assoc_ids).count() if territory_assoc_ids else 0
            else:
                territory_count = qs.filter(meta__association_territoires__contains=[territory.name]).count()
            territory_stats.append({'territory': territory, 'count': territory_count})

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

        context = {
            **self.admin_site.each_context(request),
            'title': 'Dashboard Associations',
            'total_events': total_events,
            'total_amount': total_amount,
            'association_stats': association_stats,
            'domain_stats': domain_stats,
            'territory_stats': territory_stats,
            'recu_stats': recu_stats,
            'period_stats': period_stats,
            'associations': associations,
            'domains': domains,
            'territories': territories,
            'selected_assoc': selected_assoc,
            'selected_territory': selected_territory,
            'selected_domain': selected_domain,
            'selected_recu': selected_recu,
            'start_date': start_date,
            'end_date': end_date,
            'max_assoc_count': max_assoc_count,
            'max_domain_count': max_domain_count,
            'max_territory_count': max_territory_count,
            'max_period_count': max_period_count,
            'max_recu_count': max_recu_count,
        }
        return TemplateResponse(request, "admin/historique/clictracking/dashboard.html", context)

    def meta_summary(self, obj):
        if not obj.meta:
            return "—"
        parts = [f"{k}: {v}" for k, v in obj.meta.items()]
        summary = ", ".join(parts)
        return summary[:80] + "…" if len(summary) > 80 else summary

    def has_add_permission(self, request: HttpRequest) -> bool:
        return False
 
    def has_change_permission(self, request: HttpRequest, obj=None) -> bool:
        return False
 
@admin.register(HistoriqueZakat)
class HistoriqueZakatAdmin(admin.ModelAdmin):
    list_display = (
        "cree_le",
        "statut_zakat",
        "zakat_due",
        "net_wealth",
        "total_assets",
        "total_debts",
        "nisab_type_formate",
        "nisab_threshold",
    )
    list_filter = (
        "is_zakat_due",
        "nisab_type",
        "cree_le",
    )
    search_fields = ("zakat_date",)
    readonly_fields = (
        "cree_le",
        "zakat_due",
        "is_zakat_due",
        "net_wealth",
        "total_assets",
        "total_debts",
        "nisab_type",
        "nisab_threshold",
    )
    ordering = ("-cree_le",)
    date_hierarchy = "cree_le"

    def statut_zakat(self, obj):
        if obj.is_zakat_due:
            return "Zakat dû"
        return "Pas de Zakat"
    statut_zakat.short_description = "Statut"

    def nisab_type_formate(self, obj):
        return "Argent" if obj.nisab_type == "silver" else "Or"
    nisab_type_formate.short_description = "Type de Nissab"

    def has_add_permission(self, request):
        return False  # pas de création manuelle

    def has_delete_permission(self, request, obj=None):
        return request.user.is_superuser  # suppression réservée au superuser

    def has_change_permission(self, request, obj=None):
        return False  # pas de modification
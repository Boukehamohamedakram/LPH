from django.db.models import Q
from rest_framework import viewsets, generics
from .models import (
    Association,
    DomaineIntervention,
    Territoire
)
from .serializers import (
    AssociationSerializer,
    AssociationPreviewSerializer,
    DomaineInterventionSerializer,
    LieuInterventionSerializer
)


class AssociationViewSet(viewsets.ModelViewSet):

    queryset = Association.objects.all()
    serializer_class = AssociationSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        params = self.request.query_params

        search = params.get("search")
        if search:
            queryset = queryset.filter(
                Q(nom__icontains=search) |
                Q(domaine_intervention__name__icontains=search) |
                Q(description__icontains=search) |
                Q(lieu__icontains=search)
            )

        domaines = params.get("domaines")
        if domaines:
            values = [name.strip() for name in domaines.split(",") if name.strip()]
            queryset = queryset.filter(domaine_intervention__name__in=values)

        territoires = params.get("territoires")
        if territoires:
            values = [name.strip() for name in territoires.split(",") if name.strip()]
            queryset = queryset.filter(territoires__name__in=values)

        recu_fiscal = params.get("recu_fiscal")
        if recu_fiscal and recu_fiscal.lower() in {"true", "1", "yes"}:
            queryset = queryset.filter(recu_fiscal=True)

        return queryset.distinct()

class AssociationPreviewListView(generics.ListAPIView):

    queryset = Association.objects.all()
    serializer_class = AssociationPreviewSerializer

class DomaineInterventionListView(generics.ListAPIView):
    queryset = DomaineIntervention.objects.all()
    serializer_class = DomaineInterventionSerializer

class LieuInterventionListView(generics.ListAPIView):
    queryset = Territoire.objects.all()
    serializer_class = LieuInterventionSerializer
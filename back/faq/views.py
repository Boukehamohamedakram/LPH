from rest_framework import viewsets, generics
from .models import FAQZakat, FAQAssociation
from .serializers import FAQZakatSerializer, FAQAssociationSerializer

class FAQZakatListView(generics.ListAPIView):
    queryset = FAQZakat.objects.all()
    serializer_class = FAQZakatSerializer

class FAQAssociationListView(generics.ListAPIView):
    queryset = FAQAssociation.objects.all()
    serializer_class = FAQAssociationSerializer
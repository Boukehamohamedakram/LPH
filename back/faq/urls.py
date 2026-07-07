from django.urls import path
from .views import FAQZakatListView, FAQAssociationListView

urlpatterns = [
    path("faq-zakat/", FAQZakatListView.as_view()),
    path("faq-associations/", FAQAssociationListView.as_view()),
]
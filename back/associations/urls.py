from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    AssociationViewSet, 
    AssociationPreviewListView, 
    DomaineInterventionListView, 
    LieuInterventionListView
    )


router = DefaultRouter()
router.register(r"", AssociationViewSet)

urlpatterns = [
    path("previews/", AssociationPreviewListView.as_view()),
    path("domaines-intervention/", DomaineInterventionListView.as_view()),
    path("territoires/", LieuInterventionListView.as_view()),
    path("", include(router.urls)),
]
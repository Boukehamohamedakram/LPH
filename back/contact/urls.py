from django.urls import path
from .views import (ContactView, NewsletterSubscribeView,)

urlpatterns = [
    path("subscribe-newsletter/", NewsletterSubscribeView.as_view()),
    path("", ContactView.as_view()),
]
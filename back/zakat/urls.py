from django.urls import path
from .views import get_metal_rates, get_ramadan_years

urlpatterns = [
    path('rates/', get_metal_rates, name='metal-rates'),
    path('ramadan-years/', get_ramadan_years, name='ramadan-years'),
]

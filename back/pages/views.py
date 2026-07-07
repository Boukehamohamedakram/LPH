from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import (
    AboutPage, LandingPage, AssociationsPage, ZakatPage,
    BlogPage, CalendarContent, DateContent, LegalPage, SiteConfiguration
)
from .serializers import (
    AboutPageSerializer, LandingPageSerializer, AssociationsPageSerializer,
    ZakatPageSerializer, BlogPageSerializer, CalendarContentSerializer,
    DateContentSerializer, LegalContentSerializer, SiteConfigSerializer
)

def _ctx(request):
    return {'request': request}

@api_view(['GET'])
def about_page_content(request):
    return Response(AboutPageSerializer(AboutPage.get_solo(), context=_ctx(request)).data)

@api_view(['GET'])
def landing_page_content(request):
    return Response(LandingPageSerializer(LandingPage.get_solo(), context=_ctx(request)).data)

@api_view(['GET'])
def associations_page_content(request):
    return Response(AssociationsPageSerializer(AssociationsPage.get_solo(), context=_ctx(request)).data)

@api_view(['GET'])
def zakat_page_content(request):
    return Response(ZakatPageSerializer(ZakatPage.get_solo(), context=_ctx(request)).data)

@api_view(['GET'])
def blog_page_content(request):
    return Response(BlogPageSerializer(BlogPage.get_solo(), context=_ctx(request)).data)

@api_view(['GET'])
def calendar_content(request):
    return Response(CalendarContentSerializer(CalendarContent.get_solo(), context=_ctx(request)).data)

@api_view(['GET'])
def date_content(request):
    return Response(DateContentSerializer(DateContent.get_solo(), context=_ctx(request)).data)

@api_view(['GET'])
def legal_page_content(request):
    return Response(LegalContentSerializer(LegalPage.get_solo(), context=_ctx(request)).data)

@api_view(['GET'])
def site_config(request):
    return Response(SiteConfigSerializer(SiteConfiguration.get_solo(), context=_ctx(request)).data)
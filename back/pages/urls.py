from django.urls import path
from .views import about_page_content, landing_page_content, associations_page_content, zakat_page_content, blog_page_content, calendar_content, date_content, legal_page_content, site_config
urlpatterns = [
    path('about/', about_page_content),
    path('landing/', landing_page_content),
    path('associations/', associations_page_content), 
    path('zakat/', zakat_page_content),
    path('blog/', blog_page_content),
    path('calendar/', calendar_content),
    path('date/', date_content),
    path('legal/', legal_page_content),
    path("site-config/", site_config),

]
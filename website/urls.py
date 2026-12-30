from django.urls import path
from django.views.generic import RedirectView
from . import views
from .page_data import PAGES

urlpatterns = [path('robots.txt', views.robots), path('sitemap.xml', views.sitemap)]
for name in PAGES:
    urlpatterns.append(path('' if name == 'index' else f'{name}/', views.page, {'name': name}, name=name))
    urlpatterns.append(path(f'{name}.html', RedirectView.as_view(pattern_name=name, permanent=True)))

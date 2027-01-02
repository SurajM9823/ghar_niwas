from django.urls import path
from django.views.generic import RedirectView
from . import views
from .page_data import PAGES

urlpatterns = [
    path('robots.txt', views.robots),
    path('sitemap.xml', views.sitemap),
    path('admin-dashboard/', views.dashboard, {'role': 'admin'}, name='admin_dashboard'),
    path('admin-dashboard/<slug:tab>/', views.dashboard, {'role': 'admin'}, name='admin_dashboard_tab'),
    path('agent-dashboard/', views.dashboard, {'role': 'agent'}, name='agent_dashboard'),
    path('agent-dashboard/<slug:tab>/', views.dashboard, {'role': 'agent'}, name='agent_dashboard_tab'),
    path('user-dashboard/', views.dashboard, {'role': 'user'}, name='user_dashboard'),
    path('user-dashboard/<slug:tab>/', views.dashboard, {'role': 'user'}, name='user_dashboard_tab'),
    path('add-property/', views.add_property, name='add_property'),
    path('edit-property/<str:property_id>/', views.add_property, name='edit_property'),
]
for name in PAGES:
    urlpatterns.append(path('' if name == 'index' else f'{name}/', views.page, {'name': name}, name=name))
    urlpatterns.append(path(f'{name}.html', RedirectView.as_view(pattern_name=name, permanent=True)))

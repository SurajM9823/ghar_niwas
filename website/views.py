from django.conf import settings
from django.contrib import messages
from django.http import HttpResponse
from django.shortcuts import redirect, render
from django.urls import reverse
from django.views.decorators.http import require_http_methods, require_safe
from django.utils.html import escape
from .forms import InquiryForm
from .page_data import EXTRA_LISTINGS, PAGES

DASHBOARD_META = {
    'admin': ('Admin Dashboard', 'Manage all properties, agents, permissions, customers, and inquiries on Ghar Niwas.'),
    'agent': ('Agent Dashboard', 'Manage your assigned customers, property listings, inquiries, and site visits.'),
    'user': ('User Dashboard', 'View your favorite properties, posted listings, inquiries, and profile settings.'),
}


@require_http_methods(['GET', 'HEAD', 'POST'])
def page(request, name='index'):
    if request.method == 'POST' and name != 'contact':
        return HttpResponse(status=405, headers={'Allow': 'GET, HEAD'})
    form = InquiryForm(request.POST if request.method == 'POST' else None)
    if request.method == 'POST' and form.is_valid():
        form.save()
        messages.success(request, 'Thank you. Your inquiry has been received by Ghar Niwas.')
        return redirect('contact')
    title, description = PAGES[name]
    ctx = {'page_name': name, 'page_title': title, 'page_description': description, 'canonical_url': settings.SITE_URL + reverse(name), 'social_image_url': settings.SITE_URL + settings.STATIC_URL + 'img/about.jpg', 'form': form}
    if name == 'portfolio':
        ctx['extra_listings'] = EXTRA_LISTINGS
    if name == 'property':
        ctx['similar_listings'] = EXTRA_LISTINGS[:4]
        ctx['sidebar_listings'] = EXTRA_LISTINGS[:8]
    return render(request, f'website/{name}.html', ctx)


DASHBOARD_TABS = {
    'admin': ('overview', 'properties', 'agents', 'customers', 'inquiries', 'deals', 'profile'),
    'agent': ('overview', 'properties', 'customers', 'inquiries', 'profile'),
    'user': ('overview', 'properties', 'favorites', 'inquiries', 'saved', 'profile'),
}


@require_safe
def dashboard(request, role='user', tab='overview'):
    if role not in DASHBOARD_META:
        return redirect('login')
    allowed_tabs = DASHBOARD_TABS[role]
    if tab not in allowed_tabs:
        return redirect(f'{role}_dashboard')
    title, description = DASHBOARD_META[role]
    canonical = (
        reverse(f'{role}_dashboard')
        if tab == 'overview'
        else reverse(f'{role}_dashboard_tab', args=[tab])
    )
    ctx = {
        'page_name': f'{role}_dashboard',
        'role': role,
        'active_tab': tab,
        'page_title': title,
        'page_description': description,
        'canonical_url': settings.SITE_URL + canonical,
        'extra_listings': EXTRA_LISTINGS,
    }
    return render(request, 'website/dashboard.html', ctx)


@require_safe
def add_property(request, property_id=None):
    role = request.GET.get('role', 'user')
    if role not in DASHBOARD_META:
        role = 'user'
    ctx = {
        'page_name': 'add_property',
        'role': role,
        'property_id': property_id or '',
        'is_edit': property_id is not None,
        'page_title': 'Edit Property' if property_id else 'Add Property',
        'page_description': 'List a property on Ghar Niwas with complete details, specs, amenities, and landmarks.',
        'canonical_url': settings.SITE_URL + reverse('add_property'),
    }
    return render(request, 'website/add_property.html', ctx)


@require_safe
def robots(request):
    return HttpResponse(f'User-agent: *\nDisallow: /admin/\nSitemap: {settings.SITE_URL}/sitemap.xml\n', content_type='text/plain')


@require_safe
def sitemap(request):
    entries = ''.join(f'<url><loc>{escape(settings.SITE_URL + reverse(name))}</loc></url>' for name in PAGES)
    return HttpResponse('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries + '</urlset>', content_type='application/xml')

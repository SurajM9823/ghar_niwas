from django.test import Client, TestCase, override_settings
from django.urls import reverse
from .models import Inquiry
from .page_data import PAGES
from django.contrib.staticfiles import finders
from html.parser import HTMLParser

class AssetParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.assets = []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in ('src', 'href') and value and value.startswith('/static/'):
                self.assets.append(value.removeprefix('/static/'))

@override_settings(SECURE_SSL_REDIRECT=False)
class WebsiteTests(TestCase):
    def test_pages_and_legacy_redirects(self):
        for name in PAGES:
            response = self.client.get(reverse(name))
            self.assertEqual(response.status_code, 200)
            self.assertContains(response, 'Ghar Niwas')
            self.assertContains(response, 'rel="canonical"')
            self.assertNotContains(response, 'Buy Pro Version')
            self.assertNotContains(response, 'Pro Version')
            self.assertNotContains(response, 'Builderz')
            parser = AssetParser()
            parser.feed(response.content.decode())
            for asset in parser.assets:
                self.assertIsNotNone(finders.find(asset), f'Missing asset: {asset}')
            self.assertRedirects(self.client.get(f'/{name}.html'), reverse(name), status_code=301)

    def test_valid_inquiry_is_stored_and_redirected(self):
        response = self.client.post(reverse('contact'), {'name': 'Test Person', 'email': 'test@example.com', 'subject': 'New home', 'message': 'Please discuss our project.'})
        self.assertRedirects(response, reverse('contact'))
        self.assertEqual(Inquiry.objects.count(), 1)

    def test_invalid_inquiry_is_rejected(self):
        self.client.post(reverse('contact'), {'name': 'Test', 'email': 'invalid', 'subject': 'x', 'message': 'x' * 5001})
        self.assertEqual(Inquiry.objects.count(), 0)

    def test_csrf_is_required(self):
        self.assertEqual(Client(enforce_csrf_checks=True).post(reverse('contact'), {}).status_code, 403)

    def test_discovery(self):
        self.assertContains(self.client.get('/robots.txt'), 'Sitemap:')
        self.assertContains(self.client.get('/sitemap.xml'), '<url>', count=len(PAGES))

    def test_unknown_page_and_wrong_method(self):
        self.assertEqual(self.client.get('/unknown/').status_code, 404)
        self.assertEqual(self.client.post('/about/').status_code, 405)

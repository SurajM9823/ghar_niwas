from django.contrib import admin
from .models import Inquiry

admin.site.site_header = 'Ghar Niwas Administration'
admin.site.site_title = 'Ghar Niwas Admin'

@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):
    list_display = ['subject', 'name', 'email', 'created_at', 'handled']
    list_filter = ['handled', 'created_at']
    search_fields = ['name', 'email', 'subject']
    readonly_fields = ['created_at']

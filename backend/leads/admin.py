from django.contrib import admin
from .models import Lead, Note

@admin.register(Lead)
class LeadAdmin(admin.ModelAdmin):
    list_display = ('lead_name', 'company_name', 'status', 'lead_source', 'assigned_salesperson', 'estimated_deal_value')
    list_filter = ('status', 'lead_source', 'assigned_salesperson')
    search_fields = ('lead_name', 'company_name', 'email')


@admin.register(Note)
class NoteAdmin(admin.ModelAdmin):
    list_display = ('lead', 'created_by', 'created_at')
    search_fields = ('lead__lead_name', 'content', 'created_by__username')
    list_filter = ('created_at',)
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import DashboardView, LeadNoteListCreateView, LeadViewSet

app_name = 'leads'

router = DefaultRouter()
router.register(r'leads', LeadViewSet)

urlpatterns = [
    path('dashboard/', DashboardView.as_view(), name='dashboard'),
    path('leads/<int:lead_id>/notes/', LeadNoteListCreateView.as_view(), name='lead-notes'),
    path('', include(router.urls)),
]
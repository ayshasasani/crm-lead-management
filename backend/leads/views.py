from django.db.models import Q, Sum
from rest_framework import generics, permissions, views, viewsets
from rest_framework.response import Response
from .models import Lead, Note
from .serializers import LeadSerializer, NoteSerializer


class LeadViewSet(viewsets.ModelViewSet):

    queryset = Lead.objects.all().order_by('-created_at')
    serializer_class = LeadSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = super().get_queryset()

        status = self.request.query_params.get('status')
        lead_source = self.request.query_params.get('lead_source')
        assigned_salesperson = self.request.query_params.get('assigned_salesperson')
        search = self.request.query_params.get('search')

        if status:
            queryset = queryset.filter(status=status)
        if lead_source:
            queryset = queryset.filter(lead_source=lead_source)
        if assigned_salesperson:
            queryset = queryset.filter(assigned_salesperson=assigned_salesperson)
        if search:
            queryset = queryset.filter(
                Q(lead_name__icontains=search)
                | Q(company_name__icontains=search)
                | Q(email__icontains=search)
            )

        return queryset.order_by('-created_at')


class LeadNoteListCreateView(generics.ListCreateAPIView):
    serializer_class = NoteSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Note.objects.filter(lead_id=self.kwargs['lead_id']).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(lead_id=self.kwargs['lead_id'], created_by=self.request.user)


class DashboardView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        leads = Lead.objects.all()

        return Response({
            'total_leads': leads.count(),
            'new_leads': leads.filter(status='New').count(),
            'qualified_leads': leads.filter(status='Qualified').count(),
            'won_leads': leads.filter(status='Won').count(),
            'lost_leads': leads.filter(status='Lost').count(),
            'total_estimated_deal_value': leads.aggregate(total=Sum('estimated_deal_value'))['total'] or 0,
            'total_won_deal_value': leads.filter(status='Won').aggregate(total=Sum('estimated_deal_value'))['total'] or 0,
        })
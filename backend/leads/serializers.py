from rest_framework import serializers
from .models import Lead, Note


class NoteSerializer(serializers.ModelSerializer):
    created_by = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Note
        fields = [
            'id',
            'lead',
            'content',
            'created_by',
            'created_at',
        ]
        read_only_fields = ['lead', 'created_by', 'created_at']


class LeadSerializer(serializers.ModelSerializer):
    notes_count = serializers.IntegerField(source='notes.count', read_only=True)

    class Meta:
        model = Lead
        fields = [
            'id',
            'lead_name',
            'company_name',
            'email',
            'phone_number',
            'lead_source',
            'assigned_salesperson',
            'status',
            'estimated_deal_value',
            'created_at',
            'updated_at',
            'notes_count',
        ]
        read_only_fields = ['created_at', 'updated_at', 'notes_count']
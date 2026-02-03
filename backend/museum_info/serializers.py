from rest_framework import serializers
from .models import MuseumSection, TribeInfo

class MuseumSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = MuseumSection
        fields = '__all__'

class TribeInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = TribeInfo
        fields = '__all__'

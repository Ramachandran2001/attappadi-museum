from rest_framework import viewsets
from .models import MuseumSection, TribeInfo
from .serializers import MuseumSectionSerializer, TribeInfoSerializer

class MuseumSectionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = MuseumSection.objects.all()
    serializer_class = MuseumSectionSerializer
    lookup_field = 'slug'

class TribeInfoViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TribeInfo.objects.all()
    serializer_class = TribeInfoSerializer

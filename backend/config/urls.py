from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse
from rest_framework.routers import DefaultRouter

from museum_info.views import MuseumSectionViewSet, TribeInfoViewSet
from gallery.views import GalleryImageViewSet
from contact.views import ContactMessageViewSet

router = DefaultRouter()
router.register(r'museum', MuseumSectionViewSet)
router.register(r'tribes', TribeInfoViewSet)
router.register(r'gallery', GalleryImageViewSet)
router.register(r'contact', ContactMessageViewSet)

def api_root(request):
    return JsonResponse({
        "message": "Welcome to Attappady Museum API",
        "endpoints": {
            "admin": "/admin/",
            "api": "/api/"
        }
    })

urlpatterns = [
    path('', api_root),
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

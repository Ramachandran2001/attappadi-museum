from django.contrib import admin
from .models import MuseumSection, TribeInfo

@admin.register(MuseumSection)
class MuseumSectionAdmin(admin.ModelAdmin):
    list_display = ('title', 'slug', 'order')
    prepopulated_fields = {'slug': ('title',)}

@admin.register(TribeInfo)
class TribeInfoAdmin(admin.ModelAdmin):
    list_display = ('name',)

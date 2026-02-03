from django.db import models

class MuseumSection(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    content = models.TextField()
    image = models.ImageField(upload_to='museum_sections/', blank=True, null=True)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title

class TribeInfo(models.Model):
    name = models.CharField(max_length=200) # e.g. Irula, Muduga, Kurumba
    description = models.TextField()
    history = models.TextField(blank=True)
    lifestyle = models.TextField(blank=True)
    agriculture = models.TextField(blank=True)
    main_image = models.ImageField(upload_to='tribes/', blank=True, null=True)

    def __str__(self):
        return self.name

from django.contrib import admin
from .models import Openings
from .models import CustomUser
admin.site.register(Openings)
admin.site.register(CustomUser)
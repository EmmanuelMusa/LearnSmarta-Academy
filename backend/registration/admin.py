from django.contrib import admin
from .models import StudentRegistration, OrganizationRegistration

admin.site.register(StudentRegistration)
admin.site.register(OrganizationRegistration)

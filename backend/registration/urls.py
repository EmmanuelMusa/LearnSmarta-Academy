from django.urls import path
from . import views

urlpatterns = [
    path('student/', views.register_student, name='register_student'),
    path('organization/', views.register_organization, name='register_organization'),
] 
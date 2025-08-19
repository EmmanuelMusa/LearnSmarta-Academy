from django.shortcuts import render
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import StudentRegistration, OrganizationRegistration
from django.db import IntegrityError

# Create your views here.

@api_view(['POST'])
def register_student(request):
    data = request.data
    required_fields = ['full_name', 'email', 'phone', 'institution', 'program_of_study', 'level']
    for field in required_fields:
        if field not in data:
            return Response({'error': f'Missing field: {field}'}, status=status.HTTP_400_BAD_REQUEST)
    try:
        student = StudentRegistration.objects.create(
            full_name=data['full_name'],
            email=data['email'],
            phone=data['phone'],
            institution=data['institution'],
            program_of_study=data['program_of_study'],
            level=data['level'],
            interests=data.get('interests', '')
        )
    except IntegrityError as e:
        if 'email' in str(e).lower():
            return Response({'error': 'A student with this email already exists.'}, status=status.HTTP_400_BAD_REQUEST)
        if 'phone' in str(e).lower():
            return Response({'error': 'A student with this phone number already exists.'}, status=status.HTTP_400_BAD_REQUEST)
        return Response({'error': 'Duplicate or invalid entry.'}, status=status.HTTP_400_BAD_REQUEST)
    return Response({'message': 'Student registered successfully.'}, status=status.HTTP_201_CREATED)

@api_view(['POST'])
def register_organization(request):
    data = request.data
    required_fields = ['organization_name', 'contact_person', 'email', 'phone', 'address', 'organization_type']
    for field in required_fields:
        if field not in data:
            return Response({'error': f'Missing field: {field}'}, status=status.HTTP_400_BAD_REQUEST)
    try:
        org = OrganizationRegistration.objects.create(
            organization_name=data['organization_name'],
            contact_person=data['contact_person'],
            email=data['email'],
            phone=data['phone'],
            address=data['address'],
            organization_type=data['organization_type'],
            interests=data.get('interests', '')
        )
    except IntegrityError as e:
        if 'email' in str(e).lower():
            return Response({'error': 'An organization with this email already exists.'}, status=status.HTTP_400_BAD_REQUEST)
        if 'phone' in str(e).lower():
            return Response({'error': 'An organization with this phone number already exists.'}, status=status.HTTP_400_BAD_REQUEST)
        return Response({'error': 'Duplicate or invalid entry.'}, status=status.HTTP_400_BAD_REQUEST)
    return Response({'message': 'Organization registered successfully.'}, status=status.HTTP_201_CREATED)

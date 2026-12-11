# from django.shortcuts import render
# from django.db.models import Q
# from django.shortcuts import get_object_or_404

# from rest_framework.decorators import api_view, permission_classes
# from rest_framework.permissions import IsAuthenticatedOrReadOnly
# from rest_framework.response import Response
# from rest_framework import status

# from .models import Properties,User
# from .serializers import PropertiesSerializer

# def home(request):
#     return render(request, 'index.html')
# def uylar(request):
#     return render(request, 'uylar.html')
# def uy(request):
#     return render(request, 'uy.html')
# def aloqa(request):
#     return render(request, 'aloqa.html')
# def hududlar(request):
#     return render(request, 'hududlar.html')
# def login(request):
#     return render(request, 'login.html')
# def logout(request):
#     return render(request, 'logout.html')
# def profile(request):
#     return render(request, 'profile.html')
# def register(request):
#     return render(request, 'register.html')

# @api_view(['GET'])
# def home_api(request):
#     return Response({
#         'message': 'Home Finder API ishlayapti!',
#         'status': 'success'
#     })


# @api_view(['GET', 'POST'])
# @permission_classes([IsAuthenticatedOrReadOnly])
# def properties_api(request):

#     if request.method == 'GET':

#         if request.user.is_authenticated:
#             properties = Properties.objects.filter(
#                 Q(status='Approved', is_active=True) |
#                 Q(owner_id=request.user)
#             ).distinct()
#         else:
#             properties = Properties.objects.filter(
#                 status='Approved',
#                 is_active=True
#             )

#         serializer = PropertiesSerializer(properties, many=True)

#         return Response(serializer.data)

#     elif request.method == 'POST':

#         serializer = PropertiesSerializer(data=request.data)

#         if serializer.is_valid():
#             serializer.save(owner_id=request.user)

#             return Response(
#                 serializer.data,
#                 status=status.HTTP_201_CREATED
#             )

#         return Response(
#             serializer.errors,
#             status=status.HTTP_400_BAD_REQUEST
#         )


# @api_view(['GET', 'PUT', 'PATCH', 'DELETE'])
# @permission_classes([IsAuthenticatedOrReadOnly])
# def property_detail_api(request, pk):

#     if request.user.is_authenticated:
#         properties = Properties.objects.filter(
#             Q(status='Approved', is_active=True) |
#             Q(owner_id=request.user)
#         )
#     else:
#         properties = Properties.objects.filter(
#             status='Approved',
#             is_active=True
#         )

#     property_obj = get_object_or_404(properties, pk=pk)

#     if request.method == 'GET':

#         serializer = PropertiesSerializer(property_obj)

#         return Response(serializer.data)

#     if property_obj.owner_id != request.user:
#         return Response(
#             {'error': 'Bu e’lon sizga tegishli emas.'},
#             status=status.HTTP_403_FORBIDDEN
#         )

#     if request.method == 'PUT' or request.method == 'PATCH':

#         serializer = PropertiesSerializer(
#             property_obj,
#             data=request.data,
#             partial=request.method == 'PATCH'
#         )

#         if serializer.is_valid():
#             serializer.save()

#             return Response(serializer.data)

#         return Response(
#             serializer.errors,
#             status=status.HTTP_400_BAD_REQUEST
#         )

#     if request.method == 'DELETE':

#         property_obj.delete()

#         return Response(
#             {'message': 'E’lon o‘chirildi.'},
#             status=status.HTTP_200_OK
#         )
# def get_profile_user(request):
#     return User.objects.filter(email=request.user.email).first()





    

from django.shortcuts import render, get_object_or_404
from django.db.models import Q

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from rest_framework import status

from .models import Properties, User
from .serializers import PropertiesSerializer




def home(request):
    return render(request, 'index.html')
def uylar(request):
    return render(request, 'uylar.html')
def uy(request):
    return render(request, 'uy.html')
def aloqa(request):
    return render(request, 'aloqa.html')
def hududlar(request):
    return render(request, 'hududlar.html')
def login(request):
    return render(request, 'login.html')
def logout(request):
    return render(request, 'logout.html')
def profile(request):
    return render(request, 'profile.html')
def register(request):
    return render(request, 'register.html')


def get_profile_user(request):
    if not request.user.is_authenticated:
        return None

    return User.objects.filter(
        email=request.user.email
    ).first()



@api_view(['GET'])
def home_api(request):
    return Response({
        'message': 'Home Finder API ishlayapti!',
        'status': 'success'
    })



@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticatedOrReadOnly])
def properties_api(request):

    if request.method == 'GET':

        properties = Properties.objects.filter(
            status='Approved',
            is_active=True
        )

        profile_user = get_profile_user(request)

        if profile_user:
            properties = Properties.objects.filter(
                Q(status='Approved', is_active=True) |
                Q(owner_id=profile_user)
            ).distinct()

        serializer = PropertiesSerializer(
            properties,
            many=True
        )

        return Response(serializer.data)

    if request.method == 'POST':

        profile_user = get_profile_user(request)

        if not profile_user:
            return Response(
                {'error': 'Foydalanuvchi profilingiz topilmadi.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = PropertiesSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(owner_id=profile_user)

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


@api_view(['GET', 'PUT', 'PATCH', 'DELETE'])
@permission_classes([IsAuthenticatedOrReadOnly])
def property_detail_api(request, pk):

    profile_user = get_profile_user(request)

    properties = Properties.objects.filter(
        status='Approved',
        is_active=True
    )

    if profile_user:
        properties = Properties.objects.filter(
            Q(status='Approved', is_active=True) |
            Q(owner_id=profile_user)
        )

    property_obj = get_object_or_404(
        properties,
        pk=pk
    )


    if request.method == 'GET':

        serializer = PropertiesSerializer(property_obj)

        return Response(serializer.data)



    if not profile_user or property_obj.owner_id != profile_user:
        return Response(
            {'error': 'Bu e’lon sizga tegishli emas.'},
            status=status.HTTP_403_FORBIDDEN
        )

    if request.method in ['PUT', 'PATCH']:

        serializer = PropertiesSerializer(
            property_obj,
            data=request.data,
            partial=request.method == 'PATCH'
        )

        if serializer.is_valid():
            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    if request.method == 'DELETE':

        property_obj.delete()

        return Response(
            {'message': 'E’lon o‘chirildi.'},
            status=status.HTTP_200_OK
        )

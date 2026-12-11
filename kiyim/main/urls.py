from django.urls import path
from . import views
from .views import home_api,properties_api

from .views import (
    home_api,
    properties_api,
    property_detail_api
)


urlpatterns = [
    path('api/', home_api),
    path('api/properties/', properties_api),
    path('api/properties/<int:pk>/', property_detail_api),
    path('', views.home, name='index'),
    path('index.html', views.home, name='index.html'),
    path('aloqa.html', views.aloqa, name='aloqa_html'),
    path('hududlar.html', views.hududlar, name='hududlar_html'),
    path('login.html', views.login, name='login_html'),
    path('logout.html', views.logout, name='logout_html'),
    path('profile.html', views.profile, name='profile_html'),
    path('register.html', views.register, name='register_html'),
    path('uy.html', views.uy, name='uy_html'),
    path('uylar.html', views.uylar, name='uylar_html'),
]
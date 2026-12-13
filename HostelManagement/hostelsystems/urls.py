"""
URL configuration for hostelsystems project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import include, path
from studenthostel import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.index, name='home'),
    path('index/', views.index, name='legacy_index'),
    path('login/', views.userlogin, name='login'),
    path('dashboard/', views.dashboard, name='dashboard'),
    path('booking/', views.booking, name='booking'),
    path('payment/', views.payment, name='payment'),
    path('complaint/', views.complaint, name='complaint'),
    path('booking/<int:pk>/edit/', views.edit_booking, name='edit_booking'),
    path('booking/<int:pk>/delete/', views.delete_booking, name='delete_booking'),
    path('payment/<int:pk>/edit/', views.edit_payment, name='edit_payment'),
    path('payment/<int:pk>/delete/', views.delete_payment, name='delete_payment'),
    path('complaint/<int:pk>/edit/', views.edit_complaint, name='edit_complaint'),
    path('complaint/<int:pk>/delete/', views.delete_complaint, name='delete_complaint'),
    path('profile/', views.profile, name='profile'),
    path('studenthostel/', include('studenthostel.urls')),
]

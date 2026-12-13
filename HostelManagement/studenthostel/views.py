from django.shortcuts import get_object_or_404, redirect, render
from django.contrib.auth import authenticate, login
from django.contrib.auth.forms import UserCreationForm      
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from rest_framework import viewsets
from .models import Room
from rest_framework.permissions import AllowAny
from studenthostel.serializers import RoomSerializer
from .forms import BookingForm, ComplaintForm, PaymentForm
from .models import Booking, Complaint, Payment
# Create your views here.
def index(request):
    if request.method == 'POST':
        form =UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            return redirect('dashboard')
    else:
        form = UserCreationForm()
    return render(request, 'index.html', {'form': form})

def userlogin(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return redirect('dashboard')
        else:
            return render(request, 'login.html', {'error': 'Invalid username or password'})
    return render(request, 'login.html')

@login_required
def booking(request):
    if request.method == 'POST':
        form = BookingForm(request.POST)
        if form.is_valid():
            booking = form.save(commit=False)
            booking.student = request.user
            booking.save()
            messages.success(request, 'Your room booking was submitted successfully.')
            return redirect('dashboard')
    else:
        form = BookingForm()
    return render(request, 'booking.html', {'form': form})

@login_required
def payment(request):
    if request.method == 'POST':
        form = PaymentForm(request.POST)
        if form.is_valid():
            payment = form.save(commit=False)
            payment.student = request.user
            payment.save()
            messages.success(request, 'Payment recorded successfully.')
            return redirect('dashboard')
    else:
        form = PaymentForm()
    return render(request, 'payment.html', {'form': form})

@login_required
def complaint(request):
    if request.method == 'POST':
        form = ComplaintForm(request.POST)
        if form.is_valid():
            complaint = form.save(commit=False)
            complaint.student = request.user
            complaint.save()
            messages.success(request, 'Complaint submitted successfully.')
            return redirect('dashboard')
    else:
        form = ComplaintForm()
    return render(request, 'complaint.html', {'form': form})

@login_required
def edit_booking(request, pk):
    booking = get_object_or_404(Booking, pk=pk, student=request.user)
    if request.method == 'POST':
        form = BookingForm(request.POST, instance=booking)
        if form.is_valid():
            form.save()
            messages.success(request, 'Booking updated successfully.')
            return redirect('dashboard')
    else:
        form = BookingForm(instance=booking)
    return render(request, 'booking.html', {'form': form, 'editing': True})

@login_required
def delete_booking(request, pk):
    booking = get_object_or_404(Booking, pk=pk, student=request.user)
    if request.method == 'POST':
        booking.delete()
        messages.success(request, 'Booking deleted successfully.')
    return redirect('dashboard')

@login_required
def edit_payment(request, pk):
    payment = get_object_or_404(Payment, pk=pk, student=request.user)
    if request.method == 'POST':
        form = PaymentForm(request.POST, instance=payment)
        if form.is_valid():
            form.save()
            messages.success(request, 'Payment updated successfully.')
            return redirect('dashboard')
    else:
        form = PaymentForm(instance=payment)
    return render(request, 'payment.html', {'form': form, 'editing': True})

@login_required
def delete_payment(request, pk):
    payment = get_object_or_404(Payment, pk=pk, student=request.user)
    if request.method == 'POST':
        payment.delete()
        messages.success(request, 'Payment deleted successfully.')
    return redirect('dashboard')

@login_required
def edit_complaint(request, pk):
    complaint = get_object_or_404(Complaint, pk=pk, student=request.user)
    if request.method == 'POST':
        form = ComplaintForm(request.POST, instance=complaint)
        if form.is_valid():
            form.save()
            messages.success(request, 'Complaint updated successfully.')
            return redirect('dashboard')
    else:
        form = ComplaintForm(instance=complaint)
    return render(request, 'complaint.html', {'form': form, 'editing': True})

@login_required
def delete_complaint(request, pk):
    complaint = get_object_or_404(Complaint, pk=pk, student=request.user)
    if request.method == 'POST':
        complaint.delete()
        messages.success(request, 'Complaint deleted successfully.')
    return redirect('dashboard')

@login_required
def profile(request):
    return render(request, 'profile.html', {'profile_user': request.user})

@login_required
def dashboard(request):
    bookings = Booking.objects.filter(student=request.user).order_by('-created_at')
    payments = Payment.objects.filter(student=request.user).order_by('-created_at')
    complaints = Complaint.objects.filter(student=request.user).order_by('-created_at')
    return render(request, 'dashboard.html', {
        'rooms': bookings,
        'room_count': bookings.count(),
        'payments': payments,
        'payment_count': payments.count(),
        'complaints': complaints,
        'complaint_count': complaints.count(),
    })

def base(request):
    return render(request, 'base.html')

class RoomViewSet(viewsets.ModelViewSet):
    queryset = Room.objects.all()
    serializer_class = RoomSerializer
    permission_classes = [AllowAny]
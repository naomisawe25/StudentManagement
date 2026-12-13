from django.contrib import admin
from .models import Booking, Complaint, Payment, Room


@admin.register(Room)
class RoomAdmin(admin.ModelAdmin):
    actions = None
    list_display = ('room_id', 'name', 'email', 'phone_number')
    search_fields = ('room_id', 'name', 'email', 'phone_number')


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    actions = None
    list_display = ('student', 'room_number', 'check_in_date', 'check_out_date', 'created_at')
    list_filter = ('check_in_date', 'check_out_date')
    search_fields = ('student__username', 'room_number')


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    actions = None
    list_display = ('student', 'amount', 'created_at')
    search_fields = ('student__username',)


@admin.register(Complaint)
class ComplaintAdmin(admin.ModelAdmin):
    actions = None
    list_display = ('student', 'subject', 'created_at')
    search_fields = ('student__username', 'subject', 'description')

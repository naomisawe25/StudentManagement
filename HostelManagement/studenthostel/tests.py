from django.contrib.auth.models import User
from django.test import TestCase

from .models import Complaint, Payment


class PageRoutingTests(TestCase):
    def test_homepage_is_available_at_root(self):
        response = self.client.get('/')
        self.assertEqual(response.status_code, 200)

    def test_base_page_is_available_under_app_prefix(self):
        response = self.client.get('/studenthostel/base/')
        self.assertEqual(response.status_code, 200)

    def test_booking_requires_login(self):
        response = self.client.get('/studenthostel/booking/')
        self.assertEqual(response.status_code, 302)

    def test_dashboard_is_available_under_app_prefix(self):
        user = User.objects.create_user(username='student', password='testpass')
        self.client.force_login(user)
        response = self.client.get('/studenthostel/dashboard/')
        self.assertEqual(response.status_code, 200)

    def test_complaint_submission_appears_on_dashboard(self):
        user = User.objects.create_user(username='complaint-user', password='testpass')
        self.client.force_login(user)

        response = self.client.post('/studenthostel/complaint/', {
            'subject': 'No hot water',
            'description': 'Hot water is not available in room 12.',
        })

        self.assertRedirects(response, '/studenthostel/dashboard/')
        self.assertTrue(Complaint.objects.filter(
            student=user,
            subject='No hot water',
        ).exists())

    def test_payment_submission_appears_on_dashboard(self):
        user = User.objects.create_user(username='payment-user', password='testpass')
        self.client.force_login(user)

        response = self.client.post('/studenthostel/payment/', {'amount': '2500.00'})

        self.assertRedirects(response, '/studenthostel/dashboard/')
        self.assertTrue(Payment.objects.filter(
            student=user,
            amount='2500.00',
        ).exists())

    def test_payment_amount_must_be_positive(self):
        user = User.objects.create_user(username='negative-payment', password='testpass')
        self.client.force_login(user)

        response = self.client.post('/studenthostel/payment/', {'amount': '-100.00'})

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'Amount must be greater than zero.')
        self.assertFalse(Payment.objects.filter(student=user).exists())

    def test_profile_requires_login(self):
        response = self.client.get('/studenthostel/profile/')
        self.assertEqual(response.status_code, 302)

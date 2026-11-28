from rest_framework import generics
from rest_framework.throttling import ScopedRateThrottle

from .models import Enquiry
from .serializers import EnquirySerializer


class EnquiryCreateView(generics.CreateAPIView):
    """POST /api/enquiries/ — saves a quote request from the contact form."""

    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "enquiry"

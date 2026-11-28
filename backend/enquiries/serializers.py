from rest_framework import serializers

from .models import Enquiry


class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = ["id", "name", "phone", "location", "fencing_type", "length", "message", "created_at"]
        read_only_fields = ["id", "created_at"]

    def validate_phone(self, value):
        digits = "".join(c for c in value if c.isdigit())
        if len(digits) < 10 or len(digits) > 13:
            raise serializers.ValidationError("Enter a valid phone number.")
        return value.strip()

    def validate_name(self, value):
        if not value.strip():
            raise serializers.ValidationError("Please enter your name.")
        return value.strip()

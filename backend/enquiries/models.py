from django.db import models


class Enquiry(models.Model):
    """A quote request sent from the website contact form."""

    STATUS_CHOICES = [
        ("new", "New"),
        ("contacted", "Contacted"),
        ("site_visit", "Site visit fixed"),
        ("quoted", "Quotation sent"),
        ("won", "Order confirmed"),
        ("closed", "Closed / not interested"),
    ]

    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    location = models.CharField("Site location / district", max_length=150)
    fencing_type = models.CharField(max_length=100, blank=True)
    length = models.CharField("Approx. length", max_length=60, blank=True)
    message = models.TextField(blank=True)

    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="new")
    notes = models.TextField("Internal notes", blank=True, help_text="Only visible in admin.")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Enquiry"
        verbose_name_plural = "Enquiries"

    def __str__(self):
        return f"{self.name} — {self.location} ({self.created_at:%d %b %Y})"

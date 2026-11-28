"""
Website content models. Everything here is edited from the admin panel.
Customer enquiries live in the separate `enquiries` app.
"""

from django.db import models
from django.utils.text import slugify

ICON_CHOICES = [
    ("sun", "Sun (solar)"),
    ("factory", "Factory"),
    ("sprout", "Plant / farm"),
    ("bank", "Government building"),
    ("warehouse", "Warehouse"),
    ("road", "Road / highway"),
    ("home", "House"),
    ("file", "Document"),
    ("shield", "Shield (safety)"),
    ("clock", "Clock (on time)"),
    ("user", "Person (team)"),
    ("rupee", "Rupee (rates)"),
]


# ---------------------------------------------------------------- base classes
class SingletonModel(models.Model):
    """A table that holds exactly one row (id = 1)."""

    class Meta:
        abstract = True

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    @classmethod
    def load(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj

    def __str__(self):
        return str(self._meta.verbose_name)


class OrderedModel(models.Model):
    order = models.PositiveIntegerField(default=0, help_text="Lower numbers show first.")
    is_active = models.BooleanField("Show on website", default=True)

    class Meta:
        abstract = True
        ordering = ["order", "id"]


# ---------------------------------------------------------------- company details
class SiteSettings(SingletonModel):
    company_name = models.CharField(max_length=120, default="Adhithya Enterprises")
    short_name = models.CharField(max_length=60, default="Adhithya", help_text='Used in "Connect with …".')
    logo = models.ImageField(upload_to="branding/", blank=True)
    tagline = models.CharField(max_length=200, blank=True, help_text="Short line shown in the footer.")
    address_line1 = models.CharField("Address line 1", max_length=150, blank=True)
    address_line2 = models.CharField("Address line 2", max_length=150, blank=True)
    address_line3 = models.CharField("Address line 3", max_length=150, blank=True)
    google_maps_url = models.URLField(blank=True)
    map_label = models.CharField(max_length=120, blank=True, help_text="Small text on the contact-page map.")
    mobile = models.CharField(max_length=30, blank=True, help_text="Format: +91 93630 85408")
    whatsapp = models.CharField(max_length=30, blank=True, help_text="Format: +91 75980 85408")
    email = models.EmailField(blank=True)
    gst_number = models.CharField("GST number", max_length=30, blank=True)
    footer_areas = models.CharField(max_length=250, blank=True, help_text="Areas line at the bottom of the footer.")
    copyright_year = models.PositiveIntegerField(default=2026)
    cta_eyebrow = models.CharField("CTA small label", max_length=60, default="Free Site Visit")
    cta_title = models.CharField("CTA title", max_length=120, default="Need a fence for your site?")
    cta_text = models.TextField("CTA text", blank=True)

    class Meta:
        verbose_name = "Company details"
        verbose_name_plural = "Company details"

    @staticmethod
    def _local(number):
        """'+91 93630 85408' -> '93630 85408'"""
        number = (number or "").strip()
        return number[3:].strip() if number.startswith("+91") else number

    @property
    def full_address(self):
        lines = [self.address_line1, self.address_line2, self.address_line3]
        return ", ".join(line.strip().rstrip(",") for line in lines if line.strip())

    @property
    def whatsapp_number(self):
        """Digits only, for wa.me links."""
        return "".join(c for c in self.whatsapp if c.isdigit())


# ---------------------------------------------------------------- home page
class HomePage(SingletonModel):
    hero_title_line1 = models.CharField(max_length=80, default="Fencing That")
    hero_title_line2 = models.CharField(max_length=80, default="Secures Your Land")
    hero_subtitle = models.TextField(blank=True)
    hero_button_text = models.CharField(max_length=40, default="Explore Services")
    hero_image = models.ImageField(upload_to="pages/home/", blank=True)
    who_eyebrow = models.CharField(max_length=60, default="Who We Are")
    who_title = models.CharField(max_length=120, blank=True, help_text='Use "|" to force a line break.')
    who_side_text = models.TextField(blank=True)
    who_card_label = models.CharField(max_length=60, default="Adhithya Enterprises")
    who_card_text = models.TextField(blank=True)
    who_image = models.ImageField(upload_to="pages/home/", blank=True)
    commitment_title = models.CharField(max_length=60, default="Our Commitment")
    commitment_text = models.TextField(blank=True)
    services_eyebrow = models.CharField(max_length=60, default="Our Services")
    services_title = models.CharField(max_length=120, default="Fencing Solutions")
    services_side_text = models.TextField(blank=True)
    industries_eyebrow = models.CharField(max_length=60, default="Industries We Serve")
    industries_title = models.CharField(max_length=120, blank=True)
    industries_side_text = models.TextField(blank=True)
    why_eyebrow = models.CharField(max_length=60, default="Why Choose Us")
    why_title = models.CharField(max_length=120, blank=True)
    why_side_text = models.TextField(blank=True)
    why_image = models.ImageField(upload_to="pages/home/", blank=True)

    class Meta:
        verbose_name = "Home page"
        verbose_name_plural = "Home page"


class HeroStat(OrderedModel):
    value = models.PositiveIntegerField(
        null=True, blank=True, help_text="Number that counts up (e.g. 12). Leave empty to show text instead."
    )
    suffix = models.CharField(max_length=5, blank=True, help_text='e.g. "+"')
    text = models.CharField(max_length=20, blank=True, help_text='Shown when there is no number, e.g. "TN & AP".')
    label = models.CharField(max_length=40)

    class Meta(OrderedModel.Meta):
        verbose_name = "Home hero stat"

    def __str__(self):
        return self.label


class HomeFeature(OrderedModel):
    title = models.CharField(max_length=80)
    text = models.CharField(max_length=200)
    link_text = models.CharField(max_length=30, default="Learn More")
    link = models.CharField(max_length=100, default="/about", help_text="Page path, e.g. /about or /contact")

    class Meta(OrderedModel.Meta):
        verbose_name = "Home 'Why choose us' item"

    def __str__(self):
        return self.title


# ---------------------------------------------------------------- services
class Service(OrderedModel):
    title = models.CharField(max_length=100)
    slug = models.SlugField(max_length=120, unique=True, blank=True, help_text="Filled automatically from the title.")
    description = models.TextField(help_text="Shown on the Services page card.")
    image = models.ImageField(upload_to="services/", blank=True)
    show_on_home = models.BooleanField(default=False, help_text="Show as a photo tile on the Home page (5 tiles).")
    home_order = models.PositiveIntegerField(default=0, help_text="Order of the tile on the Home page.")
    home_summary = models.CharField(max_length=200, blank=True, help_text="Short line on the Home tile.")
    footer_title = models.CharField(
        max_length=60, blank=True, help_text="Fill this to list the service in the footer (short name)."
    )

    class Meta(OrderedModel.Meta):
        verbose_name = "Service"

    def save(self, *args, **kwargs):
        if not self.slug:
            base = slugify(self.title)[:110] or "service"
            slug, n = base, 2
            while Service.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug, n = f"{base}-{n}", n + 1
            self.slug = slug
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class ServicePoint(models.Model):
    service = models.ForeignKey(Service, on_delete=models.CASCADE, related_name="points")
    text = models.CharField(max_length=100)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "id"]
        verbose_name = "Bullet point"

    def __str__(self):
        return self.text


class ServicesPage(SingletonModel):
    hero_image = models.ImageField(upload_to="pages/services/", blank=True)
    eyebrow = models.CharField(max_length=60, default="Complete Fencing Solution")
    title = models.CharField(max_length=120, default="Material + Installation")
    intro = models.TextField(blank=True)

    class Meta:
        verbose_name = "Services page"
        verbose_name_plural = "Services page"


class ProcessStep(OrderedModel):
    number = models.CharField(max_length=4, help_text='e.g. "01"')
    title = models.CharField(max_length=60)
    text = models.CharField(max_length=200)

    class Meta(OrderedModel.Meta):
        verbose_name = "Process step"

    def __str__(self):
        return f"{self.number} {self.title}"


class SiteType(OrderedModel):
    name = models.CharField(max_length=60)
    icon = models.CharField(max_length=20, choices=ICON_CHOICES, default="factory")

    class Meta(OrderedModel.Meta):
        verbose_name = "Site we fence"
        verbose_name_plural = "Sites we fence"

    def __str__(self):
        return self.name


# ---------------------------------------------------------------- industries & clients
class Industry(OrderedModel):
    title = models.CharField(max_length=80)
    icon = models.CharField(max_length=20, choices=ICON_CHOICES, default="factory")
    description = models.CharField(max_length=200)
    image = models.ImageField(upload_to="industries/", blank=True)

    class Meta(OrderedModel.Meta):
        verbose_name = "Industry"
        verbose_name_plural = "Industries"

    def __str__(self):
        return self.title


class ClientLogo(OrderedModel):
    name = models.CharField(max_length=80)
    logo = models.ImageField(upload_to="clients/")

    class Meta(OrderedModel.Meta):
        verbose_name = "Client logo"

    def __str__(self):
        return self.name


# ---------------------------------------------------------------- about page
class AboutPage(SingletonModel):
    hero_image = models.ImageField(upload_to="pages/about/", blank=True)
    block_image = models.ImageField(upload_to="pages/about/", blank=True, help_text="Photo next to 'Who We Are'.")
    band_title = models.TextField(
        default="Strong fencing.\nStronger security.\nBetter tomorrow.", help_text="One line per row."
    )
    band_text = models.TextField(blank=True)
    mission = models.TextField(blank=True)
    vision = models.TextField(blank=True)
    mission_image = models.ImageField(upload_to="pages/about/", blank=True)

    class Meta:
        verbose_name = "About page"
        verbose_name_plural = "About page"


class AboutBlock(OrderedModel):
    STYLE_CHOICES = [("dark", "Black card"), ("light", "Grey card"), ("accent", "Orange card")]

    number = models.PositiveIntegerField(default=1)
    title = models.CharField(max_length=60)
    text = models.TextField()
    style = models.CharField(max_length=10, choices=STYLE_CHOICES, default="light")

    class Meta(OrderedModel.Meta):
        verbose_name = "About block (Who we are / What we do / Our way)"
        verbose_name_plural = "About blocks"

    def __str__(self):
        return self.title


class AboutFeature(OrderedModel):
    icon = models.CharField(max_length=20, choices=ICON_CHOICES, default="shield")
    title = models.CharField(max_length=80)
    text = models.CharField(max_length=200)

    class Meta(OrderedModel.Meta):
        verbose_name = "About 'Why clients choose us' card"

    def __str__(self):
        return self.title


class ServiceArea(OrderedModel):
    name = models.CharField(max_length=60)
    highlighted = models.BooleanField(default=False, help_text="Shown as a black pill.")

    class Meta(OrderedModel.Meta):
        verbose_name = "Service area"

    def __str__(self):
        return self.name


# ---------------------------------------------------------------- contact page
class ContactPage(SingletonModel):
    hero_image = models.ImageField(upload_to="pages/contact/", blank=True)
    side_image = models.ImageField(upload_to="pages/contact/", blank=True, help_text="Photo next to 'Connect with'.")
    form_eyebrow = models.CharField(max_length=60, default="Request a Quote")
    form_title = models.CharField(max_length=120, default="Tell Us About Your Site")
    form_text = models.TextField(blank=True)
    service_areas_text = models.CharField(max_length=250, blank=True)

    class Meta:
        verbose_name = "Contact page"
        verbose_name_plural = "Contact page"
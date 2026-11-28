"""
python manage.py seed_content           -> fills an EMPTY database with the current website content
python manage.py seed_content --force   -> wipes the website content and loads it again

Text comes from seed/content.json and photos from seed/images/.
Enquiries are never touched.
"""

import json
from pathlib import Path

from django.conf import settings
from django.core.files import File
from django.core.management.base import BaseCommand
from django.db import transaction

from website.models import (
    AboutBlock,
    AboutFeature,
    AboutPage,
    ClientLogo,
    ContactPage,
    HeroStat,
    HomeFeature,
    HomePage,
    Industry,
    ProcessStep,
    Service,
    ServiceArea,
    ServicePoint,
    ServicesPage,
    SiteSettings,
    SiteType,
)

SEED_DIR = Path(settings.BASE_DIR) / "seed"
LIST_MODELS = [
    HeroStat,
    HomeFeature,
    ServicePoint,
    Service,
    ProcessStep,
    SiteType,
    Industry,
    ClientLogo,
    AboutBlock,
    AboutFeature,
    ServiceArea,
]
SINGLETONS = [SiteSettings, HomePage, AboutPage, ServicesPage, ContactPage]


class Command(BaseCommand):
    help = "Load the default Adhithya Enterprises website content (text + photos) into the database."

    def add_arguments(self, parser):
        parser.add_argument("--force", action="store_true", help="Delete existing website content first.")

    def set_image(self, obj, field, path):
        """Attach /images/xyz.jpg from seed/images to an ImageField."""
        if not path:
            return
        src = SEED_DIR / "images" / Path(path).name
        if not src.exists():
            self.stdout.write(self.style.WARNING(f"  missing image: {src.name}"))
            return
        with src.open("rb") as fh:
            getattr(obj, field).save(src.name, File(fh), save=False)

    @transaction.atomic
    def handle(self, *args, **opts):
        if Service.objects.exists() and not opts["force"]:
            self.stdout.write(self.style.WARNING("Content already exists. Use --force to replace it."))
            return

        if opts["force"]:
            for m in LIST_MODELS:
                m.objects.all().delete()
            for m in SINGLETONS:
                m.objects.all().delete()

        d = json.loads((SEED_DIR / "content.json").read_text(encoding="utf-8"))

        # ---------------- company details
        st, cta = d["settings"], d["cta"]
        s = SiteSettings(
            company_name=st["company_name"],
            short_name=st["short_name"],
            tagline=st["tagline"],
            address_line1=st["address_line1"],
            address_line2=st["address_line2"],
            address_line3=st["address_line3"],
            google_maps_url=st["google_maps_url"],
            map_label=st["map_label"],
            mobile=st["mobile"],
            whatsapp=st["whatsapp"],
            email=st["email"],
            gst_number=st["gst_number"],
            footer_areas=st["footer_areas"],
            copyright_year=st["copyright_year"],
            cta_eyebrow=cta["eyebrow"],
            cta_title=cta["title"],
            cta_text=cta["text"],
        )
        self.set_image(s, "logo", st["logo"])
        s.save()

        # ---------------- home
        h = d["home"]
        hero, who, why = h["hero"], h["who_we_are"], h["why_header"]
        home = HomePage(
            hero_title_line1=hero["title_line1"],
            hero_title_line2=hero["title_line2"],
            hero_subtitle=hero["subtitle"],
            hero_button_text=hero["button_text"],
            who_eyebrow=who["eyebrow"],
            who_title=who["title"],
            who_side_text=who["side_text"],
            who_card_label=who["card_label"],
            who_card_text=who["card_text"],
            commitment_title=who["commitment_title"],
            commitment_text=who["commitment_text"],
            services_eyebrow=h["services_header"]["eyebrow"],
            services_title=h["services_header"]["title"],
            services_side_text=h["services_header"]["side_text"],
            industries_eyebrow=h["industries_header"]["eyebrow"],
            industries_title=h["industries_header"]["title"],
            industries_side_text=h["industries_header"]["side_text"],
            why_eyebrow=why["eyebrow"],
            why_title=why["title"],
            why_side_text=why["side_text"],
        )
        self.set_image(home, "hero_image", hero["image"])
        self.set_image(home, "who_image", who["image"])
        self.set_image(home, "why_image", why["image"])
        home.save()

        for i, x in enumerate(hero["stats"]):
            HeroStat.objects.create(
                value=x.get("value"), suffix=x.get("suffix", ""), text=x.get("text", ""), label=x["label"], order=i
            )
        for i, x in enumerate(d["home_features"]):
            HomeFeature.objects.create(
                title=x["title"], text=x["text"], link_text=x["link_text"], link=x["link"], order=i
            )

        # ---------------- services
        for i, x in enumerate(d["services"]):
            sv = Service(
                title=x["title"],
                slug=x["slug"],
                description=x["description"],
                show_on_home=x.get("show_on_home", False),
                home_order=x.get("home_order", 0),
                home_summary=x.get("home_summary", ""),
                footer_title=x.get("footer_title", ""),
                order=i,
            )
            self.set_image(sv, "image", x["image"])
            sv.save()
            for j, p in enumerate(x["points"]):
                ServicePoint.objects.create(service=sv, text=p, order=j)

        sp = d["services_page"]
        page = ServicesPage(eyebrow=sp["eyebrow"], title=sp["title"], intro=sp["intro"])
        self.set_image(page, "hero_image", sp["hero_image"])
        page.save()

        for i, x in enumerate(d["process_steps"]):
            ProcessStep.objects.create(number=x["number"], title=x["title"], text=x["text"], order=i)
        for i, x in enumerate(d["site_types"]):
            SiteType.objects.create(name=x["name"], icon=x["icon"], order=i)

        # ---------------- industries & clients
        for i, x in enumerate(d["industries"]):
            ind = Industry(title=x["title"], icon=x["icon"], description=x["description"], order=i)
            self.set_image(ind, "image", x["image"])
            ind.save()
        for i, x in enumerate(d["clients"]):
            c = ClientLogo(name=x["name"], order=i)
            self.set_image(c, "logo", x["logo"])
            c.save()

        # ---------------- about
        a = d["about"]
        about = AboutPage(
            band_title="\n".join(a["band_title"]),
            band_text=a["band_text"],
            mission=a["mission"],
            vision=a["vision"],
        )
        self.set_image(about, "hero_image", a["hero_image"])
        self.set_image(about, "block_image", a["block_image"])
        self.set_image(about, "mission_image", a["mission_image"])
        about.save()

        for i, x in enumerate(a["blocks"]):
            AboutBlock.objects.create(number=x["number"], title=x["title"], text=x["text"], style=x["style"], order=i)
        for i, x in enumerate(d["about_features"]):
            AboutFeature.objects.create(icon=x["icon"], title=x["title"], text=x["text"], order=i)
        for i, x in enumerate(d["service_areas"]):
            ServiceArea.objects.create(name=x["name"], highlighted=x["highlighted"], order=i)

        # ---------------- contact
        c = d["contact_page"]
        contact = ContactPage(
            form_eyebrow=c["form_eyebrow"],
            form_title=c["form_title"],
            form_text=c["form_text"],
            service_areas_text=c["service_areas_text"],
        )
        self.set_image(contact, "hero_image", c["hero_image"])
        self.set_image(contact, "side_image", c["side_image"])
        contact.save()

        self.stdout.write(self.style.SUCCESS("Website content loaded. Open /admin/ to edit it."))

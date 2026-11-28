"""
GET /api/site-content/

Returns ALL website content in one response, in exactly the same shape
as frontend/src/data/siteData.js, so the React site can switch from the
bundled file to live admin data without any component changes.
"""

from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import (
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
    ServicesPage,
    SiteSettings,
    SiteType,
)


def _active(model):
    return model.objects.filter(is_active=True).order_by("order", "id")


@api_view(["GET"])
def site_content(request):
    def img(field):
        return request.build_absolute_uri(field.url) if field else ""

    s = SiteSettings.load()
    home = HomePage.load()
    about = AboutPage.load()
    sp = ServicesPage.load()
    cp = ContactPage.load()

    services = _active(Service).prefetch_related("points")

    data = {
        "settings": {
            "company_name": s.company_name,
            "short_name": s.short_name,
            "logo": img(s.logo),
            "tagline": s.tagline,
            "address_line1": s.address_line1,
            "address_line2": s.address_line2,
            "address_line3": s.address_line3,
            "full_address": s.full_address,
            "mobile": s.mobile,
            "mobile_display": s._local(s.mobile),
            "whatsapp": s.whatsapp,
            "whatsapp_display": s._local(s.whatsapp),
            "whatsapp_number": s.whatsapp_number,
            "email": s.email,
            "gst_number": s.gst_number,
            "google_maps_url": s.google_maps_url,
            "map_label": s.map_label,
            "footer_areas": s.footer_areas,
            "copyright_year": s.copyright_year,
            "social_links": [
                {"platform": "whatsapp", "label": "WA", "url": f"https://wa.me/{s.whatsapp_number}"},
                {"platform": "phone", "label": "Call", "url": f"tel:{s.mobile.replace(' ', '')}"},
                {"platform": "email", "label": "Mail", "url": f"mailto:{s.email}"},
            ],
        },
        "cta": {"eyebrow": s.cta_eyebrow, "title": s.cta_title, "text": s.cta_text},
        "home": {
            "hero": {
                "title_line1": home.hero_title_line1,
                "title_line2": home.hero_title_line2,
                "subtitle": home.hero_subtitle,
                "button_text": home.hero_button_text,
                "image": img(home.hero_image),
                "stats": [
                    {"value": st.value, "suffix": st.suffix, "text": st.text, "label": st.label}
                    for st in _active(HeroStat)
                ],
            },
            "who_we_are": {
                "eyebrow": home.who_eyebrow,
                "title": home.who_title,
                "side_text": home.who_side_text,
                "card_label": home.who_card_label,
                "card_text": home.who_card_text,
                "image": img(home.who_image),
                "commitment_title": home.commitment_title,
                "commitment_text": home.commitment_text,
            },
            "services_header": {
                "eyebrow": home.services_eyebrow,
                "title": home.services_title,
                "side_text": home.services_side_text,
            },
            "industries_header": {
                "eyebrow": home.industries_eyebrow,
                "title": home.industries_title,
                "side_text": home.industries_side_text,
            },
            "why_header": {
                "eyebrow": home.why_eyebrow,
                "title": home.why_title,
                "side_text": home.why_side_text,
                "image": img(home.why_image),
            },
        },
        "services": [
            {
                "id": sv.id,
                "slug": sv.slug,
                "title": sv.title,
                "footer_title": sv.footer_title,
                "home_summary": sv.home_summary,
                "description": sv.description,
                "points": [p.text for p in sv.points.all()],
                "image": img(sv.image),
                "show_on_home": sv.show_on_home,
                "home_order": sv.home_order,
            }
            for sv in services
        ],
        "industries": [
            {"id": i.id, "title": i.title, "icon": i.icon, "description": i.description, "image": img(i.image)}
            for i in _active(Industry)
        ],
        "home_features": [
            {"id": f.id, "title": f.title, "text": f.text, "link_text": f.link_text, "link": f.link}
            for f in _active(HomeFeature)
        ],
        "clients": [{"id": c.id, "name": c.name, "logo": img(c.logo)} for c in _active(ClientLogo)],
        "about": {
            "hero_image": img(about.hero_image),
            "blocks": [
                {"id": b.id, "number": b.number, "title": b.title, "text": b.text, "style": b.style}
                for b in _active(AboutBlock)
            ],
            "block_image": img(about.block_image),
            "band_title": [line.strip() for line in about.band_title.splitlines() if line.strip()],
            "band_text": about.band_text,
            "mission": about.mission,
            "vision": about.vision,
            "mission_image": img(about.mission_image),
        },
        "about_features": [
            {"id": f.id, "icon": f.icon, "title": f.title, "text": f.text} for f in _active(AboutFeature)
        ],
        "service_areas": [{"id": a.id, "name": a.name, "highlighted": a.highlighted} for a in _active(ServiceArea)],
        "services_page": {
            "hero_image": img(sp.hero_image),
            "eyebrow": sp.eyebrow,
            "title": sp.title,
            "intro": sp.intro,
        },
        "process_steps": [
            {"id": p.id, "number": p.number, "title": p.title, "text": p.text} for p in _active(ProcessStep)
        ],
        "site_types": [{"id": t.id, "name": t.name, "icon": t.icon} for t in _active(SiteType)],
        "contact_page": {
            "hero_image": img(cp.hero_image),
            "side_image": img(cp.side_image),
            "form_eyebrow": cp.form_eyebrow,
            "form_title": cp.form_title,
            "form_text": cp.form_text,
            "service_areas_text": cp.service_areas_text,
        },
    }
    return Response(data)

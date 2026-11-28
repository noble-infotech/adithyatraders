"""Admin panel for the website content. Enquiries are handled in enquiries/admin.py."""

from django.contrib import admin
from django.shortcuts import redirect
from django.urls import reverse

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
    ServicePoint,
    ServicesPage,
    SiteSettings,
    SiteType,
)


class SingletonAdmin(admin.ModelAdmin):
    """One-row pages: open the edit form directly; no extra rows, no delete."""

    def has_add_permission(self, request):
        return super().has_add_permission(request) and not self.model.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False

    def changelist_view(self, request, extra_context=None):
        obj = self.model.load()
        opts = self.model._meta
        return redirect(reverse(f"admin:{opts.app_label}_{opts.model_name}_change", args=[obj.pk]))


for singleton in (SiteSettings, HomePage, AboutPage, ServicesPage, ContactPage):
    admin.site.register(singleton, SingletonAdmin)


class OrderedAdmin(admin.ModelAdmin):
    list_editable = ("order", "is_active")


def register_list(model, *columns):
    options = {"list_display": (*columns, "order", "is_active")}
    admin.site.register(model, type(f"{model.__name__}Admin", (OrderedAdmin,), options))


register_list(HeroStat, "label", "value", "suffix", "text")
register_list(HomeFeature, "title", "link")
register_list(ProcessStep, "title", "number")
register_list(SiteType, "name", "icon")
register_list(Industry, "title", "icon")
register_list(ClientLogo, "name")
register_list(AboutBlock, "title", "number", "style")
register_list(AboutFeature, "title", "icon")
register_list(ServiceArea, "name", "highlighted")


class ServicePointInline(admin.TabularInline):
    model = ServicePoint
    extra = 1


@admin.register(Service)
class ServiceAdmin(OrderedAdmin):
    list_display = ("title", "show_on_home", "home_order", "order", "is_active")
    search_fields = ("title", "description")
    prepopulated_fields = {"slug": ("title",)}
    inlines = [ServicePointInline]
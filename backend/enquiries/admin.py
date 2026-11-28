from io import BytesIO
from xml.sax.saxutils import escape

from django.contrib import admin
from django.http import HttpResponse
from django.utils import timezone
from django.utils.html import format_html
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

from .models import Enquiry

STATUS_COLOURS = {
    "new": "#f36523",
    "contacted": "#3b82f6",
    "site_visit": "#8b5cf6",
    "quoted": "#0ea5e9",
    "won": "#16a34a",
    "closed": "#6b7280",
}

# light background colours for the Status cell
STATUS_FILLS = {
    "new": "FDE3D4",
    "contacted": "DBEAFE",
    "site_visit": "EDE9FE",
    "quoted": "E0F2FE",
    "won": "DCFCE7",
    "closed": "E5E7EB",
}


# =====================================================================
# EXCEL (.xlsx)
# =====================================================================
def build_enquiries_xlsx(queryset):
    wb = Workbook()
    ws = wb.active
    ws.title = "Enquiries"

    headers = [
        ("S.No", 7), ("Date", 18), ("Name", 22), ("Phone", 17), ("Site location", 24),
        ("Fencing type", 26), ("Approx. length", 16), ("Message", 45), ("Status", 18), ("Notes", 35),
    ]

    thin = Side(style="thin", color="9CA3AF")
    box = Border(left=thin, right=thin, top=thin, bottom=thin)
    header_fill = PatternFill("solid", fgColor="5E6B4F")
    header_font = Font(bold=True, color="FFFFFF", size=11)
    zebra = PatternFill("solid", fgColor="F4F4F2")

    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=len(headers))
    t = ws.cell(row=1, column=1, value=f"Adhithya Enterprises — Customer Enquiries ({timezone.localtime():%d-%m-%Y})")
    t.font = Font(bold=True, size=14)
    ws.row_dimensions[1].height = 28

    for col, (text, width) in enumerate(headers, start=1):
        c = ws.cell(row=2, column=col, value=text)
        c.font = header_font
        c.fill = header_fill
        c.border = box
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        ws.column_dimensions[get_column_letter(col)].width = width

    for i, e in enumerate(queryset.order_by("-created_at"), start=1):
        row = i + 2
        values = [
            i, timezone.localtime(e.created_at).strftime("%d-%m-%Y %I:%M %p"), e.name, e.phone, e.location,
            e.fencing_type, e.length, e.message, e.get_status_display(), e.notes,
        ]
        for col, value in enumerate(values, start=1):
            c = ws.cell(row=row, column=col, value=value)
            c.border = box
            c.alignment = Alignment(vertical="top", wrap_text=True, horizontal="center" if col == 1 else "left")
            if i % 2 == 0:
                c.fill = zebra
        sc = ws.cell(row=row, column=9)
        sc.fill = PatternFill("solid", fgColor=STATUS_FILLS.get(e.status, "FFFFFF"))
        sc.font = Font(bold=True)

    ws.freeze_panes = "A3"
    ws.auto_filter.ref = f"A2:{get_column_letter(len(headers))}{max(ws.max_row, 2)}"
    ws.page_setup.orientation = "landscape"

    buf = BytesIO()
    wb.save(buf)
    return buf.getvalue()


# =====================================================================
# PDF
# =====================================================================
def build_enquiries_pdf(queryset):
    buf = BytesIO()
    doc = SimpleDocTemplate(
        buf, pagesize=landscape(A4),
        leftMargin=10 * mm, rightMargin=10 * mm, topMargin=12 * mm, bottomMargin=12 * mm,
        title="Customer Enquiries", author="Adhithya Enterprises",
    )
    cell = ParagraphStyle("cell", fontName="Helvetica", fontSize=8.5, leading=10.5)
    head = ParagraphStyle("head", fontName="Helvetica-Bold", fontSize=9, leading=11,
                          textColor=colors.white, alignment=TA_CENTER)
    bold = ParagraphStyle("bold", parent=cell, fontName="Helvetica-Bold")
    title = ParagraphStyle("title", fontName="Helvetica-Bold", fontSize=15, leading=18)
    sub = ParagraphStyle("sub", fontName="Helvetica", fontSize=9, leading=12, textColor=colors.HexColor("#5f5f5c"))

    def P(text, style=cell):
        return Paragraph(escape(str(text or "")).replace("\n", "<br/>"), style)

    headers = ["S.No", "Date", "Name", "Phone", "Site location", "Fencing type", "Length", "Message", "Status", "Notes"]
    widths = [11, 26, 28, 26, 30, 32, 18, 50, 25, 31]

    items = list(queryset.order_by("-created_at"))
    rows = [[P(h, head) for h in headers]]
    for i, e in enumerate(items, start=1):
        rows.append([
            P(i), P(timezone.localtime(e.created_at).strftime("%d-%m-%Y %I:%M %p")), P(e.name), P(e.phone),
            P(e.location), P(e.fencing_type), P(e.length), P(e.message), P(e.get_status_display(), bold), P(e.notes),
        ])

    table = Table(rows, colWidths=[w * mm for w in widths], repeatRows=1)
    style = [
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#5E6B4F")),
        ("GRID", (0, 0), (-1, -1), 0.6, colors.HexColor("#9CA3AF")),
        ("BOX", (0, 0), (-1, -1), 1.2, colors.HexColor("#5E6B4F")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("VALIGN", (0, 0), (-1, 0), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]
    for r, e in enumerate(items, start=1):
        if r % 2 == 0:
            style.append(("BACKGROUND", (0, r), (-1, r), colors.HexColor("#F4F4F2")))
        style.append(("BACKGROUND", (8, r), (8, r), colors.HexColor("#" + STATUS_FILLS.get(e.status, "FFFFFF"))))
    table.setStyle(TableStyle(style))

    def footer(canvas, doc_):
        canvas.saveState()
        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(colors.HexColor("#6b7280"))
        canvas.drawString(10 * mm, 7 * mm, "Adhithya Enterprises — Customer Enquiries")
        canvas.drawRightString(landscape(A4)[0] - 10 * mm, 7 * mm, f"Page {doc_.page}")
        canvas.restoreState()

    story = [
        Paragraph("Adhithya Enterprises — Customer Enquiries", title),
        Paragraph(f"Downloaded on {timezone.localtime():%d-%m-%Y %I:%M %p} &nbsp;·&nbsp; {len(items)} enquiries", sub),
        Spacer(1, 6 * mm),
        table,
    ]
    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    return buf.getvalue()


# =====================================================================
# ADMIN
# =====================================================================
@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ("created_at", "name", "phone_link", "location", "fencing_type", "status_badge", "status")
    list_display_links = ("created_at", "name")
    list_editable = ("status",)
    list_filter = ("status", "fencing_type", "created_at")
    search_fields = ("name", "phone", "location", "message")
    list_per_page = 50
    readonly_fields = ("name", "phone", "location", "fencing_type", "length", "message", "created_at", "updated_at")
    fieldsets = (
        ("Customer request (from website)",
         {"fields": ("name", "phone", "location", "fencing_type", "length", "message", "created_at")}),
        ("Follow-up", {"fields": ("status", "notes", "updated_at")}),
    )
    actions = ["export_pdf", "export_excel", "mark_contacted"]

    def has_add_permission(self, request):
        return False

    @admin.display(description="Phone")
    def phone_link(self, obj):
        digits = "".join(c for c in obj.phone if c.isdigit())
        wa = digits if len(digits) > 10 else f"91{digits}"
        return format_html(
            '<a href="tel:{}">{}</a> &nbsp;<a href="https://wa.me/{}" target="_blank" '
            'style="color:#25d366;font-weight:600">WA</a>',
            obj.phone, obj.phone, wa,
        )

    @admin.display(description="", ordering="status")
    def status_badge(self, obj):
        return format_html(
            '<span style="background:{};color:#fff;padding:3px 10px;border-radius:12px;font-size:11px;'
            'white-space:nowrap">{}</span>',
            STATUS_COLOURS.get(obj.status, "#6b7280"), obj.get_status_display(),
        )

    @admin.action(description="Download selected as PDF")
    def export_pdf(self, request, queryset):
        response = HttpResponse(build_enquiries_pdf(queryset), content_type="application/pdf")
        response["Content-Disposition"] = f'attachment; filename="enquiries_{timezone.localtime():%d-%m-%Y}.pdf"'
        return response

    @admin.action(description="Download selected as Excel (.xlsx)")
    def export_excel(self, request, queryset):
        response = HttpResponse(
            build_enquiries_xlsx(queryset),
            content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        )
        response["Content-Disposition"] = f'attachment; filename="enquiries_{timezone.localtime():%d-%m-%Y}.xlsx"'
        return response

    @admin.action(description="Mark selected as Contacted")
    def mark_contacted(self, request, queryset):
        updated = queryset.update(status="contacted")
        self.message_user(request, f"{updated} enquiry(ies) marked as contacted.")
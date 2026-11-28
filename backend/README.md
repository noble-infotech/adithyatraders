# Adhithya Enterprises — Backend (Django + MySQL + Admin panel)

Everything on the website (company address, phone, WhatsApp, GST, page texts,
photos, services, industries, client logos …) is edited from the **admin panel**.
Customer enquiries from the contact form are saved in **MySQL** and listed in the admin.

---

## 1. Install (Windows, one time)

You need **Python 3.11–3.13** and **MySQL 8** (MySQL Installer, or XAMPP's MySQL).

### a) Create the database
Open **MySQL Workbench** (or the MySQL command line) and run:

```sql
CREATE DATABASE adhithya_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### b) Set up Python
Open a terminal **inside the `backend` folder**:

```bat
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

> If `mysqlclient` fails to install, run `pip install pymysql` instead.
> The project switches to PyMySQL automatically.

### c) Settings file
Copy `.env.example` to `.env` and fill in your MySQL password:

```
DB_NAME=adhithya_db
DB_USER=root
DB_PASSWORD=your_mysql_password
```

Also change `SECRET_KEY` to any long random text.

### d) Create the tables, load the website content, create your login

```bat
python manage.py migrate
python manage.py seed_content
python manage.py createsuperuser
```

`seed_content` loads all current website text and photos into MySQL.
`createsuperuser` asks for the username and password you'll use in the admin.

---

## 2. Run

```bat
venv\Scripts\activate
python manage.py runserver
```

| What | Address |
|---|---|
| Admin panel | http://127.0.0.1:8000/admin/ |
| Website data (API) | http://127.0.0.1:8000/api/site-content/ |
| Enquiry form endpoint | POST http://127.0.0.1:8000/api/enquiries/ |

### Connect the React site
In the **frontend** folder create a file named `.env` containing:

```
VITE_API_URL=http://127.0.0.1:8000/api
```

Restart `npm run dev`. The website now reads everything from the admin panel,
and the contact form saves enquiries to MySQL (and still opens WhatsApp).

Run both at the same time: `python manage.py runserver` (backend) and `npm run dev` (frontend).

---

## 3. Admin panel guide

| Admin menu | What it changes on the website |
|---|---|
| **Company details** | Logo, address, mobile, WhatsApp, email, GST, map link, footer text, "Need a fence?" banner (top bar, footer, contact page — everywhere) |
| **Home page** | Hero heading/text/photo, "Who we are", section headings, "Why choose us" photo |
| Home hero stats | The 3 numbers in the white box (12+, 4+, TN & AP) |
| Home 'Why choose us' items | The 4 items with "Learn More" links |
| **Services** | All 12 service cards: title, text, photo, bullet points. Tick *Show on home* for the 5 Home tiles; fill *Footer title* to list it in the footer |
| Services page | Services page header photo + intro |
| Process steps | 01 Site Visit → 04 Installation |
| Sites we fence | Chips on Services page |
| **Industries** | Industry slider cards on Home |
| **Client logos** | Adani, Amara Raja, JSW, Waaree strip |
| **About page** | About header photo, grey band, mission & vision |
| About blocks | Who We Are / What We Do / Our Way cards |
| About 'Why clients choose us' cards | 4 icon cards |
| Service areas | "Where we work" pills |
| **Contact page** | Contact header photo, gate photo, form texts |
| **Enquiries** | All quote requests. Change *Status*, add notes, click **WA** to chat, select rows → *Export to Excel (CSV)* |

Tips
- **Order** column: lower number shows first. You can edit it directly in the list and press *Save*.
- Untick **Show on website** to hide an item without deleting it.
- In titles you can type `|` to force a line break, e.g. `Tailored Fencing|for Every Site`.
- Photos: use JPG, at least 1400 px wide (headers 1920 px).

---

## 4. Useful commands

```bat
python manage.py seed_content --force   :: reset all website content to the original (enquiries are kept)
python manage.py changepassword admin   :: change admin password
python manage.py collectstatic          :: before going live (copies admin CSS/JS to staticfiles/)
```

## 5. Going live (short)

1. In `.env`: `DEBUG=False`, a new `SECRET_KEY`, your domain in `ALLOWED_HOSTS`,
   your website address in `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS`.
2. `python manage.py collectstatic`
3. Run with Gunicorn (Linux) behind Nginx; let Nginx serve `/static/` and `/media/`.
4. Frontend: set `VITE_API_URL=https://your-domain/api` and run `npm run build`.

## Folder structure

```
backend/
├── config/          settings.py (MySQL, CORS, API), urls.py
├── website/         all website content: models, admin, API (site-content)
│   └── management/commands/seed_content.py
├── enquiries/       contact-form enquiries: model, admin (status, CSV export), API
├── seed/            default content.json + images used by seed_content
├── media/           uploaded photos (created automatically)
├── requirements.txt
└── .env.example
```

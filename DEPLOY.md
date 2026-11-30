# Render hosting

## 1. Database (Neon, free)
neon.com -> sign up -> New project -> Connect -> copy the connection string
(starts with `postgresql://`).

## 2. Photos (Cloudinary)
Cloudinary dashboard -> API Keys -> copy the `CLOUDINARY_URL` value
(starts with `cloudinary://`; replace <your_api_secret> with the real secret).

## 3. Push to GitHub
Commit these files and push.

## 4. Render
New -> Blueprint -> pick the repository. Fill in:
- DATABASE_URL              (from step 1)
- CLOUDINARY_URL            (from step 2)
- DJANGO_SUPERUSER_USERNAME (your admin user name)
- DJANGO_SUPERUSER_PASSWORD (a strong password)

## 5. Check the addresses
If Render gives a different address (extra letters), update
CORS_ALLOWED_ORIGINS (API service) and VITE_API_URL (website service),
then Manual Deploy both.

Website: https://adithyatraders-website.onrender.com
Admin:   https://adithyatraders-api.onrender.com/admin/

Never commit .env files or passwords.

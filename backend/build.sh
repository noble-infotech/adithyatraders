#!/usr/bin/env bash
# Render build script
set -o errexit

if [ -z "$DATABASE_URL" ] || [ -z "$CLOUDINARY_URL" ]; then
  echo "ERROR: set DATABASE_URL and CLOUDINARY_URL in the Render Environment tab."
  exit 1
fi

pip install -r requirements.txt
python manage.py collectstatic --noinput
python manage.py migrate --noinput
python manage.py seed_content     # loads content only when the database is empty
python manage.py ensure_admin

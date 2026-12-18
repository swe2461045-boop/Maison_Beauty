GitHub Pages нийтлэх хавтас.

Энэ ZIP-д docs/index.html хараахан байхгүй. Үндсэн хавтаснаас PUBLISH_PAGES.bat ажиллуулах (эсвэл npm.cmd install, дараа нь npm.cmd run build ажиллуулах) үед Vite docs/index.html болон docs/assets файлуудыг үүсгэнэ.
Build амжилттай болсны дараа docs хавтсыг main branch руу commit/push хийнэ.
GitHub Settings > Pages: Deploy from a branch > main > /docs.
Repository нэр: Beauty_Booking. Vite base зам: /Beauty_Booking/.

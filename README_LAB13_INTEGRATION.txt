MAISON BEAUTY — LAB 13 AUTHENTICATION CONTEXT

АЖИЛЛУУЛАХ
1. Энэ хавтсыг VS Code дээр нээнэ.
2. Terminal дээр npm install ажиллуулна.
3. npm run dev ажиллуулж локал сайтаа шалгана.
4. GitHub Pages-д оруулахын өмнө npm run build ажиллуулна. Build-ийн файлууд docs/ хавтсанд үүснэ.

LAB 13 ШААРДЛАГА
- src/components/AuthContext.jsx: createContext, useContext, useState; login(), logout(), register().
- src/pages/AuthPages.jsx: Login болон Register форм.
- src/components/ProtectedRoute.jsx: нэвтрээгүй хэрэглэгчийг login руу чиглүүлнэ.
- src/components/RoleRoute.jsx: role эрхээр маршрут хамгаална.
- src/pages/AccountPages.jsx: Dashboard, StaffDashboard, MyBookings.
- src/App.jsx: AuthProvider болон маршрутын тохиргоо.

ТУРШИЛТЫН ЭРХ
Admin: admin@maison.mn / 123456
Staff: staff@maison.mn / 123456
Customer: customer@maison.mn / 123456

ROUTES
/ /booking /login /register /dashboard /my-bookings /staff /admin

GITHUB PAGES
Repository: beauty-booking-DK
Vite base: /beauty-booking-DK/
Settings > Pages > Deploy from a branch > main > /docs > Save
Дараа өөрчлөлт оруулах бүрдээ npm run build хийж, docs болон source файлуудаа commit/push хийнэ.

АНХААРУУЛГА
Энэ нь сургалтын demo. Нууц үг browser localStorage-д хадгалагдах жишээ тул бодит хэрэглэгчийн системд серверийн authentication ашиглах шаардлагатай.

# Maison Beauty — Цаг захиалгын систем

React + Vite ашиглан бүтээсэн гоо сайхны салон цаг захиалгын систем.

## Локал орчинд ажиллуулах

```bash
npm install
npm run dev
```

## GitHub Pages-д нийтлэх (БАГШИЙН ШААРДЛАГА)

Энэ төсөл GitHub Pages-ийн **Deploy from a branch** тохиргоог ашиглана.

- Branch: `main`
- Folder: `/docs`
- Repository: `swe2461045-boop/Beauty_Booking`
- Нийтлэх URL: `https://swe2461045-boop.github.io/Beauty_Booking/`

### Нийтлэхийн өмнөх алхам

1. Repository-ийн үндсэн хавтас (`package.json` байгаа хавтас)-д Terminal нээнэ.
2. `npm.cmd install` ажиллуулна.
3. `npm.cmd run build` ажиллуулна.
4. Build амжилттай дууссаны дараа `docs/` хавтас дотор `index.html`, `assets/`, `404.html`, `.nojekyll` үүссэн эсэхийг шалгана. Одоогийн ZIP-д `docs/` нь зөвхөн placeholder файлуудтай; build хийж байж нийтлэх файлууд үүснэ.
5. Эдгээр файлыг GitHub-д commit/push хийнэ.

```bash
git add .
git commit -m "Build site for GitHub Pages docs"
git push origin main
```

### GitHub Settings

Repository → Settings → Pages → Build and deployment:

- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/docs**
- Save

`vite.config.js` доторх `base: '/Beauty_Booking/'` нь GitHub дээрх repository нэртэй яг таарч байх ёстой. Repository нэрийг өөрчилбөл энэ замыг мөн өөрчилнө. Build хийхэд `docs/`-ийн хуучин агуулгыг Vite цэвэрлээд шинэ нийтлэх файлуудаар сольдог.

## Анхаарах зүйл

Энэ нь сургалтын/demo хувилбар. Захиалгууд тухайн браузерын `localStorage`-д хадгалагдана. Бодит хэрэглээнд backend, database, authentication болон сервер талын эрхийн хамгаалалт шаардлагатай.

## Нэмэлт боломжууд

- Dark mode / Light mode сонголт.
- Захиалгын мэдээлэл, үйлчилгээ болон төлбөрийн тооцоолол.
- Зурагтай нэвтрэх, бүртгүүлэх дэлгэц болон хэрэглэгчийн хувийн мэдээлэл засах.
- Админ самбарт бүртгэлтэй хэрэглэгчдийн жагсаалт, эрх идэвхжүүлэх/идэвхгүй болгох удирдлага.
- Хэрэглэгчийн захиалгын хэсэг.

## Нүүр хуудасны навигац ба ажилтны удирдлага
- Нүүр хуудсанд зүүн талын тогтмол навигацийн sidebar нэмэгдсэн. Үйлчилгээ, мэргэжилтэн, бидний тухай хэсэг рүү шууд шилжинэ.
- Админ эрхээр `/admin` хэсгийн **Ажилтнууд** цэснээс ажилтны нэр, имэйл, утас, нууц үг, мэргэжил, ажлын туршлага, танилцуулгыг харах, засах, шинэ ажилтан бүртгэх боломжтой.
- Админ ажилтны эрхийг идэвхгүй/идэвхтэй болгож болно. Идэвхгүй ажилтан нэвтрэх боломжгүй.
- Демо хувилбарын хэрэглэгч болон ажилтны мэдээлэл тухайн төхөөрөмжийн LocalStorage-д хадгалагдана. Энэ нь серверт синк хийхгүй бөгөөд бодит нэвтрэлтэд сервер талын нууц үгийн hash, өгөгдлийн сан, API эрхийн шалгалт шаардлагатай.


## Хэрэглэгчийн эрх ба админ удирдлага
- Нэвтрэх, бүртгүүлэх дэлгэц нь салон интерьерийн зургийг ашигласан responsive хоёр баганат загвартай.
- Үйлчлүүлэгч `/dashboard` хэсгээс нэр, имэйл, утасны мэдээллээ шинэчилж, захиалга болон захиалгын түүх рүү шилжинэ.
- Админ `/admin` хэсгээс захиалга, үйлчилгээ, ажилтан, үйлчлүүлэгчийн бүртгэлийг хянана. Хэрэглэгч болон ажилтны эрхийг идэвхгүй/идэвхтэй болгож болно.
- Нэвтрэх үед идэвхгүй эрхтэй хэрэглэгчийг систем нэвтрүүлэхгүй.
- Одоогийн нэвтрэлт нь сургалтын demo бөгөөд нууц үг LocalStorage-д хадгалагдана. Бодит хэрэглээнд backend, password hashing, session/token, server-side role authorization болон database хэрэгтэй.

## GitHub Pages deployment verification
Run `PUBLISH_PAGES.bat` on a Windows computer with Node.js LTS and internet access. The script uses `npm ci` to install the exact versions in `package-lock.json`, then runs the production build. It verifies that `docs/index.html`, `docs/assets/`, `docs/404.html`, and `docs/.nojekyll` exist before you push. Do not push an empty or source-only `docs` folder as the published site.

Note: the current authentication and booking data are browser LocalStorage demo data. They are not a secure multi-user backend and do not synchronize between devices. Do not use real customer passwords or sensitive data in this demo deployment.

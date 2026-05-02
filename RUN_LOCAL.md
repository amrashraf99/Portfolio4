# تشغيل الموقع على جهازك — 3 طرق

## ✅ الأسهل: النسخة الجاهزة (Static Build)

1. حمّل الملف: **`amr-ashraf-portfolio-STATIC.zip`**
2. فك الضغط → هتلاقي مجلد فيه `index.html` وملفات CSS/JS.
3. شغّل الموقع بأي طريقة من هذه:

### أولاً — بـ Python (أسهل حاجة)
```bash
cd <المجلد المفكوك>
python -m http.server 8000
```
ثم افتح: http://localhost:8000

### ثانيًا — بـ Node.js
```bash
npx serve
```

### ثالثًا — VS Code
- ثبّت إضافة **Live Server**
- كليك يمين على `index.html` → **Open with Live Server**

---

## 🌐 النشر المجاني على الإنترنت

### Netlify (أسرع حل — دون حساب غير البريد)
1. افتح: https://app.netlify.com/drop
2. اسحب **مجلد البناء بالكامل** (مفكوك من الزيب) وأفلته في الصفحة
3. خلاص! الرابط جاهز في ثوانٍ

### GitHub Pages
1. انشئ مستودع (repo) على GitHub باسم — مثلاً — `amr-ashraf-portfolio`.
2. ارفع محتويات مجلد البناء:
   ```bash
   cd <المجلد المفكوك>
   git init
   git add .
   git commit -m "Deploy portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/amr-ashraf-portfolio.git
   git push -u origin main
   ```
3. في إعدادات الريبو → Pages → Source → اختر `main` واضغط Save.
4. بعد دقيقة سيظهر رابط مثل: `https://<username>.github.io/amr-ashraf-portfolio/`

### Vercel
- اربط حسابك على vercel.com بـ GitHub → حدّد الريبو → Deploy. دون أي إعدادات.

---

## 🔧 النسخة الكاملة (للتعديل)

لو عايز تعدل الكود وتضيف مثلاً مشاريع جديدة:

1. حمّل: **`amr-ashraf-portfolio-SOURCE.zip`**
2. ثبّت المتطلبات:
   - Node.js 18+
   - Yarn (`npm i -g yarn`)
   - Python 3.10+ (اختياري للباك-إند)
   - MongoDB (اختياري)
3. شغّل الفرونت-إند:
   ```bash
   cd frontend
   yarn install
   yarn start
   ```
4. افتح: http://localhost:3000

> التعديلات في `frontend/src/data/mock.js` تغير البيانات (السيرة، المشاريع، الخدمات…).
> الترجمات في `frontend/src/i18n/translations.js`.

لإعادة بناء النسخة النهائية:
```bash
cd frontend
yarn build
```
ستجد النتيجة في `frontend/build/`

# فروشگاه کدخدا — فقط فرانت‌اند

Next.js / React / TypeScript / Tailwind CSS / Motion. بدون بک‌اند و دیتابیس. محصولات و تصاویر نمایشی هستند. ورود، خرید و عضویت فقط رابط نمایشی‌اند.

## اجرا
Node.js 22 و Git را نصب کنید. در پوشه‌ای که package.json قرار دارد:

```powershell
npm install
npm run dev
```

http://localhost:3000

## GitHub
فایل ZIP را در پوشه جدید استخراج کنید، نه داخل پروژه قدیمی kadkhoda-shop. همان پوشه حاوی package.json را در VS Code باز کنید. اگر مخزن مقصد خالی است:

```powershell
git init -b main
git add .
git status
git commit -m "Initial KadKhoda frontend"
git remote add origin https://github.com/zahraiman13812-coder/kadkhoda.git
git push -u origin main
```

اگر origin وجود دارد: `git remote set-url origin https://github.com/zahraiman13812-coder/kadkhoda.git`.
اگر commit نام و ایمیل خواست، git config user.name و git config user.email را با اطلاعات خود تنظیم کنید و commit را تکرار کنید.
در صورت خطا ادامه ندهید. از force push استفاده نکنید.

## آپدیت
```powershell
git add .
git commit -m "Update storefront"
git push
```

## بررسی
```powershell
npm run lint
npm run build
```

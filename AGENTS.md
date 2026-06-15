# راهنمای Agent (Cursor / Claude / GPT / Stitch)

این repo **مستندات برند و وب‌سایت Karnoweb** است — نه کد اپلیکیشن.

## قبل از هر کار

1. [docs/TEMPLATE.md](docs/TEMPLATE.md) — قالب ثابت هر فایل
2. [00-brand/brand-overview.md](00-brand/brand-overview.md) — هویت و پیام
3. [00-brand/colors-and-theme.md](00-brand/colors-and-theme.md) — توکن‌های بصری
4. [01-global/sitemap.md](01-global/sitemap.md) — ساختار URL

## قوانین

- هر صفحه/سکشن = یک فایل `.md` در پوشه مربوط
- همه سکشن‌های قالب را حفظ کن (حتی اگر کوتاه باشد)
- لحن: Technical, Enterprise, Modern — فارسی رسمی و روشن
- Karnoweb = زیرساخت دیجیتال + سامانه + رشد (نه فقط طراحی سایت)
- UI مرجع: Vercel, Linear, Stripe, Framer

## اولویت محتوا

فایل‌های تکمیل‌شده: `brand-overview`, `colors-and-theme`, `sitemap`, `02-home/overview`, `03-services/overview`, `04-products/overview`.

بقیه: پیش‌نویس — هنگام ویرایش، از overview همان بخش و brand پیروی کن.

## نمونه prompt

```text
بر اساس 02-home/hero-section.md و 00-brand و docs/TEMPLATE.md،
سکشن Hero صفحه اصلی را به Alpine + Tailwind پیشنهاد بده.
```

## تبدیل به PRD

از چند فایل مرتبط یک PRD بساز: Goal + Sections + Components + CTA + Technical از `18-technical/`.

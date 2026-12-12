# Учебный проект «миграция сайта на Astro» (услуга F) — 2026-12-11
Репо (создаёт Роман, пустой публичный): Butcherok/learning-astro-migration. Источник: learning/astro-migration в workspace. Pages: main /docs (Роман).
Демо «Northside Bike Workshop» (вымышленный, 5 страниц, HTML+jQuery+Bootstrap 3, тяжёлые картинки) написано Claude. Astro 7.5, astro:assets.
Замеры (Lighthouse 13.8, локально без сжатия/CDN, медиана из 3, среднее по 5 страницам): mobile perf 83→99, desktop 90→100; a11y 70→100; SEO 85→100; вес страницы 4.5 МБ→165 КБ (главная 10.9 МБ→243 КБ); запросов 7.6→4.6. Большая часть a11y/SEO — доп. правки при миграции (lang, alt, labels, контраст, favicon), в отчёте разделено. Демо-картинки специально тяжёлые: цифры не обещать клиентам.
Сборка в облаке: node_modules НЕ строить на /mnt/project-files (очень медленно) — строить в /tmp. docs/after собран с BASE_PATH=/learning-astro-migration/after.
Не проверено: Firefox/Safari, редиректы, CMS. CI .github/workflows/build.yml не запускался (репо ещё нет).
Карточка F: catalog/F-astro-migration.md, черновик Upwork 2131434401619300239 (Overview+Pricing заполнены; Gallery/Requirements/Description/Review — дальше). Картинки: catalog/gallery/F1-astro-report.png, F2-astro-before-after.png.

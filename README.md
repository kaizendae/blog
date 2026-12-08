<div align="center">
  <img alt="Logo" src="https://user-images.githubusercontent.com/29705703/128719328-ed17026c-09f8-4f7c-a435-02881dc49b96.png" width="100px" />
</div>
<h1 align="center">
  kaizendae.com
</h1>
<p align="center">
  My portfolio built with <a href="https://nextjs.org/" target="_blank">Nextjs</a> and hosted with <a href="https://www.vercel.com/" target="_blank">Vercel</a>
</p>

## Writing in Arabic

Add an MDX file to `data/blog/`. Set `lang: ar` for Arabic or `lang: ar-MA` for Moroccan Arabic. Set `lang: en` for an English article with an Arabic title. If you omit the field, the blog infers the language from the title.

```yaml
---
title: 'كيف كنستعمل Kubernetes'
lang: ar-MA
date: '2026-12-08'
tags: ['Kubernetes', 'بنية تحتية']
summary: 'ملاحظات على تشغيل الخدمات.'
draft: true
---
```

Arabic articles read from right to left. Use fenced code blocks for commands. For a full English passage within an Arabic article, use `<p lang="en" dir="ltr">…</p>`.

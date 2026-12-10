# Merfin Clinic

Merfin Clinic is a responsive dermatology website built with Astro. It includes featured skin, hair and laser treatments, interactive before-and-after comparisons, and a consultation form.

[View the live site](https://merfin-clinic.vercel.app/)

## Run locally

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321/). Run `npm run build` to generate the static site in `dist/` and `npm run preview` to serve that build locally.

## Pages

- `/` shows featured treatments, before-and-after sliders, and the Mumbai map.
- `/treatments/` is the starting point for the full treatment catalogue.
- `/book-a-consultation/` lets visitors choose an online or in-clinic visit, enter their preferences, and review their details.

The site uses GSAP for animation, Lenis for scrolling, and Hugeicons for interface icons. Consultation details stay in the browser. A booking service is required to receive requests and confirm appointments.

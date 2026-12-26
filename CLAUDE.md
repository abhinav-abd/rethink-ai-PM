# My portfolio website

> Practice project. The copy is deliberately humorous, and revenue, download and performance figures have been removed on purpose. Don't add business figures back. Dates are kept for the timeline.

## Rules for every change
- Follow style-guide.md exactly for every visual decision: colours, typefaces, font sizes, spacing, and button and link states.
- Never invent new colours or font sizes. Use only the values listed in style-guide.md. If something seems to need a new value, ask first and add it to style-guide.md before using it.
- Check every page on a phone-sized screen (about 375px wide) before calling it done: no horizontal scrolling, nothing cut off or overlapping, and buttons easy to tap.
- Don't use the `design-taste-frontend` skill on this site: it requires a hero entrance animation, and this site shows all content on load with no entrance animations. If another design skill suggests something that conflicts with this file or style-guide.md, these two files win.

## What this is
My one-page personal portfolio. Plain HTML, CSS and a little vanilla JavaScript, no frameworks, no build tools. It must work by double-clicking index.html (the contact form only sends from the live site).

## How I want it to look and feel
- Clean, modern, professional design, with a light, humorous voice in the writing
- Generous spacing, nothing cramped
- One consistent colour palette, readable type
- Works well on phones and laptops
- All content visible on load, no fade-in animations
- Interactive for visitors: small, optional extras (fun facts, clickable avatar, chatty message counter) that add to the page but never hide its content

## About me
- Name: Abhinav Dwivedi
- Tagline: Aspiring Product Manager who's thinking of helping kids finish their homework, so their parents don't have to pretend they remember algebra.
- About: Business Analyst by day (regulatory reporting for global banks and fintechs); learning product management at Rethink Systems under Shravan Bhaiya by night, and thinking about building homework help for kids. Inspiration: my kid, Atharv, whose homework I have to get done.
- LinkedIn: https://in.linkedin.com/in/abhinavdwivedi88
- Email: abd24corp@gmail.com

## Work experience (newest first)
- Product Management Student at Rethink Systems, under Shravan Bhaiya | 2026
  - Learning to ask "but why?" professionally, under Shravan Bhaiya.
  - Building this portfolio as course homework.
  - Turning frameworks, case studies and feedback into product instincts.
- Business Analyst at global companies (TCS, Capgemini, Wipro, BNY, Revolut), various roles | 2012 – Current
  - Delivered regulatory reporting projects for international banks.
  - Translated stakeholder needs into specs for delivery teams.
  - Writes clear requirements that developers actually read.

## Projects
- MeraTutor | Wanna-be project · Aspiring · To be announced | Still an idea. What it'll be: a home-tutor app that guides kids through homework step by step instead of handing them answers. | The problem: homework help needs a parent with time, patience and algebra. | My hunch: one good hint teaches more than a finished answer. | What I'd test first: a week of paper hints with Atharv, counting how often a hint is enough. | Where it is now: an idea and a pile of notes. | Link: none yet (link hidden on page until a real URL exists)

## Education
- BE (Bachelor of Engineering), Information Technology | Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal | 2007 – 2011

## Files
- index.html: the page
- styles.css: the styling
- style-guide.md: the design rules every visual change must follow
- fun.js: interactive extras (fun facts, clickable avatar, message counter)
- validation.js, contact-form.js: contact form checks and sending
- api/contact.js: Vercel server function that saves form submissions to Supabase (keys live in Vercel environment variables)
- photo.jpg: my photo
- resume.html: the source of my resume; after editing it, print it to PDF (A4, no headers or footers) over resume.pdf
- resume.pdf: my resume, the file visitors download

<p align="center"><a href="pictures/tour-with-music.mp4"><img src="pictures/tour.webp" alt="A tour of the Skill Up Youth website: two students learn on a rooftop at night, then the course cards slide over each other" width="100%"></a></p>

<p align="center"><b><a href="pictures/tour-with-music.mp4">▶ Watch the tour with our music</a></b> (26 seconds)</p>

# Skill Up Youth

**Lights off. Learning on.**

Skill Up Youth is an NGO in Gujranwala, Pakistan. This is our free learning website for young people who do not have steady internet, steady electricity or money for lessons.

[What students get](#what-students-get) · [How far we are](#how-far-we-are) · [Build the site](#build-the-site) · [Set up login](#set-up-login) · [Safety](#keeping-students-safe)

## What students get

<table><tr>
<td align="center" width="20%"><img src="media/marketing-move.webp" alt="" width="150"><br><b>Digital marketing</b><br>20 chapters</td>
<td align="center" width="20%"><img src="media/automation-move.webp" alt="" width="150"><br><b>Automation</b><br>20 chapters</td>
<td align="center" width="20%"><img src="media/python-move.webp" alt="" width="150"><br><b>Python</b><br>20 chapters</td>
<td align="center" width="20%"><img src="media/websites-move.webp" alt="" width="150"><br><b>Website building</b><br>20 chapters</td>
<td align="center" width="20%"><img src="media/english-move.webp" alt="" width="150"><br><b>English</b><br>40 chapters, A1 to B2</td>
</tr></table>

The first four courses go from beginner to advanced.

- **Lessons:** a video lesson, a text to read and a practice task in every chapter. Many chapters use a real teacher on YouTube.
- **Practice in the page:** students run Python and build web pages without installing anything.
- **Tests:** 6 questions after each chapter, with United States grades. A new test has different questions.
- **Ticks:** a chapter is finished only when the video was watched to the end and the test was passed.
- **Certificate:** for passing a 50-question final test with 80% or more.
- **Questions page:** for questions about the courses only.
- **Offline copy:** one file with all the courses. It works with no internet, but gives no ticks or certificates.

<p align="center"><img src="pictures/phone.jpg" alt="The home page on a phone" width="260"></p>

## How far we are

- [x] All 120 chapters and the test questions
- [x] Grades, ticks, certificates and the offline copy
- [x] Sign-up and login pages (Google, GitHub, or email with a code)
- [ ] Turn on login: finish the Supabase setup and connect an email service
- [ ] Put the site on its web address
- [ ] Real teachers for the last 53 chapters (67 of 120 are ready)
- [ ] Watch and check every YouTube video

## Build the site

You need Python 3. There is nothing else to install.

```
python build.py
```

The finished site appears in the `website` folder. Open `website/offline.html` in a browser to see every course with no login.

## What is in each folder

| Place | What it holds |
|---|---|
| `src/page.html` | The page, its styles and its code |
| `src/*.js` | Chapters, test questions and the list of videos |
| `media/` | The film, the moving pictures and the welcome tune |
| `music/` | The program that makes our tune, "Lights On" |
| `film-source/` | The three.js scenes that made the film |
| `vendor/` | Libraries and fonts made by others |
| `supabase-setup.sql` | Database rules for student accounts |
| `build.py` | Puts everything together |
| `website/` | The finished site |

## Set up login

1. Make a project at [supabase.com](https://supabase.com).
2. Run `supabase-setup.sql` in the SQL Editor.
3. Turn on the "Before User Created" hook with the function `reject_temporary_email`.
4. Put `{{ .Token }}` in the "Confirm sign up" and "Reset password" email templates.
5. Connect a custom SMTP email service.
6. Put your own project address and **publishable** key in `build.py`, and build again.

Never put a `secret` or `service_role` key in this project.

## Keeping students safe

Our students are children, so the site collects as little as possible. An account keeps the email, ticks, grades and the name on the certificate. Answers to the welcome questions stay on the student's own device. Nothing is used for advertising.

## Thanks to

- [Skulpt](https://skulpt.org) runs Python in the browser
- [Supabase](https://supabase.com) keeps accounts
- [three.js](https://threejs.org) made the 3D film
- "Lights On" is an original tune made for Skill Up Youth. The site plays 10 seconds of it, once, on a first visit
- [Lexend](https://www.lexend.com) and Anton are the fonts
- [disposable-email-domains](https://github.com/disposable-email-domains/disposable-email-domains) lists temporary email services
- The teachers on YouTube. Their videos belong to them, and we only link to them or play them through YouTube.

Licences for the libraries and fonts are in [`vendor/licences`](vendor/licences).

## Who we are

Founded by **Abdullah Naveed**, with co-founder **Ahmer Ishfaq**. Learn, skill, grow.

[Back to all projects](../README.md)

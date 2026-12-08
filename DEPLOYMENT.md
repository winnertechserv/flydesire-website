# Deployment and setup

Everything below is a one-time console or CLI step. The site itself is static files
plus Firestore; there is no build server.

## 1. Regenerate pages after a content change

```
node tools/build.mjs
node tools/sync-shell.mjs
```

See `tools/content/README.md`.

## 2. Firebase project

```
firebase deploy --only hosting,firestore:rules
```

`firebase.json` serves the repository root, rewrites `/admin`, and sets the CSP and
cache headers. `tools/` and Markdown files are excluded from deploys.

## 3. Admin access (required — the panel cannot bootstrap itself)

`firestore.rules` grants admin rights to the email addresses listed in
`admin_config/settings`, and that document can only be written by an existing admin.
Create it by hand in the Firebase console before the first sign-in, or every account
lands on the "not authorised" screen:

* Collection `admin_config`, document id `settings`
* Field `allowed_admins` — an array of strings, the Google account emails of your staff

## 4. App Check (anti-spam for the public forms)

The contact and profile forms are open to the public by design; the rules pin their
shape but cannot tell a student from a script. App Check is what does that.

1. **Enable the App Check API** on the project
   (`console.developers.google.com/apis/api/firebaseappcheck.googleapis.com`). Until
   this is done the SDK's token exchange answers 403, which is why
   `APP_CHECK_ENABLED` in `firebase-config.js` currently ships as `false`.
2. Firebase console → App Check → register the web app with the **reCAPTCHA v3**
   provider, using the same site key as `RECAPTCHA_SITE_KEY` in `firebase-config.js`.
3. Set `APP_CHECK_ENABLED = true` in `firebase-config.js` and redeploy hosting.
4. Leave Firestore enforcement **off** at first and watch the App Check metrics.
5. When verified requests dominate, switch Firestore to enforced.
6. For local development, the browser console prints a debug token on first load —
   add it under App Check → Apps → Manage debug tokens.

Until step 5 is done, the `leads` collection accepts writes from anything that sends
the right shape. The rules stop malformed and forged records; App Check is what stops
volume.

Doing it in this order means a key mismatch cannot take the live contact form down.

## 5. Cloudinary upload preset

The admin panel uploads images with an unsigned preset, so the preset name is public
in `admin/index.html`. In the Cloudinary console, restrict the preset
(`flydesire_uploads`): allowed formats, maximum file size, a fixed folder, and
moderation if you want it. The panel also rejects non-images and files over 5 MB
before uploading.

## 6. Seed the content collections

Sign in to `/admin` and:

* **Destinations** → *Seed Default Destinations* — adds the eight published pages to
  the menu. The menu only switches to Firestore once every visible entry has a `url`,
  so a partially seeded collection leaves the built-in menu in place.
* **Settings** → confirm phone, email, office hours and both office addresses. These
  drive the header, footer, contact page and WhatsApp links across the whole site.
* **Testimonials / Success Stories** → add entries before removing the legacy
  `testimonials/` and `success-stories/` folders.

## 7. Analytics

`analytics.js` loads GA4 with the measurement id already in `firebase-config.js` and
sends `profile_submit`, `contact_submit`, `whatsapp_click`, `phone_click`,
`email_click`, `country_page_enquiry` and `course_page_enquiry`. It stays silent on
localhost. In GA4, mark the submit events as conversions, and verify in DebugView.

Also add the property to Google Search Console and submit
`https://flydesire.com/sitemap.xml`.

## 8. Moving the domain to Firebase Hosting

The repository still contains `CNAME`, which points the domain at GitHub Pages. Both
cannot serve the same domain.

1. Deploy to Firebase and check the site on the `*.web.app` URL.
2. Add the custom domain in Firebase Hosting and follow its DNS instructions.
3. Once DNS has propagated, delete `CNAME` and disable the GitHub Pages build.

## 9. Clean up after security testing

Two deliberately-labelled test documents were written to the live `leads` collection
while testing the rules. Delete them from the admin panel's Leads tab:

* `ZZ SECURITY TEST - please delete` — proof that the old rules accepted a forged
  submission with an unverified captcha token and an injected field
* `ZZ TEST` — an end-to-end check of the contact form against live Firestore

## 10. Still to arrange

* **Lead notification email.** Submissions land in Firestore and appear in `/admin`,
  but nothing emails the team. That needs a Cloud Function plus an email provider, or
  a third-party relay — not built, because it changes the project's billing setup.
* **Content verification.** Every destination and course page carries a last-reviewed
  date. The figures were compiled from public sources and must be checked against the
  official links on each page before publishing.

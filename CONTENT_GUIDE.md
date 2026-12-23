# Updating the website

You do not need to touch any code. Words and photos live in three places:

- `/content`: longer text for the About, Contact and Home pages
- `/data`: lists, such as sisters, awards, photos and videos
- `/public/images`: the photos

## Publish a change

Two people edit this site, so always start with the newest version.

1. **Before editing:** `git pull`
2. **Make the change,** then check it: `node scripts/check-content.mjs`. To see it first, run `pnpm dev` and open http://localhost:3000.
3. **Publish:** commit, then `git push` to `main`.

GitHub checks the site and publishes it in a few minutes. Watch it under **Actions** on GitHub. A green check means it is live. A red X means it was not published, and the live site did not change.

**To undo a change:** `git revert` that commit, then push.

Do not publish from a computer with the Vercel command. It can overwrite someone else's changes.

**Tips for the `/data` files:** copy an existing entry and change it. Keep the quotation marks. Put a comma after every entry except the last one. To check a file, paste it into https://jsonlint.com.

This project is public, so anyone can read these files. Do not write private notes, phone numbers or personal details in them.

## Add a line

Open `data/lines.json` and add this **just before** the `bonus-sisters` entry:

```json
{
  "slug": "line-22",
  "kind": "line",
  "number": 22,
  "name": "Name of the line",
  "date": "November 7, 2026",
  "semester": "Fall 2026",
  "published": false,
  "photo": "/images/sisters/line-22/group.jpg",
  "sisters": []
},
```

1. Put the line photo at `public/images/sisters/line-22/group.jpg`.
2. Add the sisters (see below).
3. Change `"published": false` to `true` when the line is ready.

The line stays hidden until it is published **and** has a name and at least one sister. Its page, the menu, the timelines and the footer then update on their own.

Next, open `data/site.json` and change the two numbers under `stats`. They are typed by hand.

## Add a sister

Inside a line's `"sisters": [ ]`:

```json
{
  "number": 1,
  "name": "First Last",
  "letter": "A",
  "major": "Biology",
  "minor": null,
  "certificate": null,
  "postGrad": null,
  "ethnicity": "Mexican",
  "photo": "/images/sisters/line-22/first-last.jpg"
}
```

Use `null` for anything you do not have, and it will not show. If the crop cuts off a face, add `"focus": "50% 10%"`. The second number moves the crop: 0% is the top and 100% is the bottom.

## Add photos

1. Put the photo in `public/images/media/` in the folder for that gallery, such as `sisterhood`.
2. Add it to that gallery in `data/galleries.json`:

```json
{ "src": "/images/media/sisterhood/37.jpg", "alt": "Four sisters at a picnic table" }
```

When replacing a photo, give the new file a new name. The old one can stay in browsers for a while otherwise. Resize camera files to about 1600 pixels wide first.

Photos show in the order they are listed. `alt` describes the photo for people who cannot see it. Use originals at least 1600 pixels wide when you can. Do not use screenshots.

## Add an award

Add an entry to `data/awards.json`. The oldest award comes first:

```json
{
  "term": "Spring 2027",
  "text": "In Spring 2027, the chapter won the **\"Name of the Award\"** award.",
  "photo": "/images/about/awards/spring-2027.jpg",
  "alt": "Sisters holding the award"
}
```

`**two stars**` makes text bold. The first bold phrase is also the award's heading on the timeline. Put a backslash before quotation marks inside text, as shown. Use `null` for `photo` if there is none.

## Other updates

| To change | Edit |
|---|---|
| Home page headline and introduction | `content/home.md` |
| History, involvement and contact text | the matching file in `/content` |
| Home page numbers, principles, social links, menu | `data/site.json` |
| Interest Form link | `interestForm` in `data/site.json` |
| Home page gallery photos | `data/home.json` |
| Scholarship status, recipients, winners, rules | `data/scholarship.json` |
| Videos | `data/videos.json` (the `id` is the end of the YouTube link) |

In headlines, `*one star*` makes a word italic.

## Rules from nationals

Use the official wordmark files exactly as they are. Do not recolor, redraw or edit them, and do not add the shield without written permission. Questions go to externalaffairs@lambdalady.org.

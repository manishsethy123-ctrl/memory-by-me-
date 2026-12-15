MEMORY BY ME - Website (Manish Sethi)
=====================================
HOW TO OPEN
 Double-click index.html. (For best results use VS Code "Live Server" or upload the whole folder to any web host.)

FOLDERS
 index.html        page structure
 css/style.css     all design / colours / layout
 js/data.js        ALL YOUR CONTENT (name, phone, email, links, photos, videos, services, reviews, booked dates)
 js/main.js        page behaviour (gallery, calendar, animations) - no need to edit
 images/           your photos  (gallery/ and stories/ are ready for your work)
 videos/           your videos (.mp4)

ADD YOUR OWN WORK (edit js/data.js)
 1. Copy photos into images/gallery/ , e.g. images/gallery/wedding1.jpg
 2. In data.js find the portfolio list and set  img:"images/gallery/wedding1.jpg"
 3. For videos copy the .mp4 into videos/ and set  video:"videos/reel1.mp4"
    (keep the video small, ideally under 50 MB, or host it on your own server)
 4. Same for stories[] (cover, gallery, video), films[] and reviews[].

MUST CHANGE
 whatsapp   -> your number with country code, no + (e.g. 919876543210). The booking form sends enquiries here.
 phone, email, instagram, facebook, youtube
 booked     -> dates you are already booked, format "2026-12-20"

COLOURS: top of css/style.css (:root) - --red, --wine, --gold, --ivory.

# בית ההמפ בצוקים: אתר האורחים

## מה יש בתיקייה
- `index.html`: האתר השיווקי בעברית (tsuqim.bokish-tech.com)
  - רק הבית הגדול: `#house` · רק הסטודיו: `#studio36`
- `en/index.html`: האתר השיווקי באנגלית (tsuqim.bokish-tech.com/en/, גם עם `#house` / `#studio36`)
- `guide/index.html`: מדריך האורחים, נשלח רק למי שהזמין (tsuqim.bokish-tech.com/guide/#house או #studio)
- `assets/`: עיצוב (`site.css`, `tour.css`), סקריפטים, תמונות (`images/`)

## לפני שמעלים: למלא את הסימונים הצהובים
חפשו `class="todo"`. שם יש לכם דברים שרק אתם יודעים: Wi-Fi, איפה המפתח, חנייה, ממ"ד, מרפאה קרובה, פחי זבל, מטף, קישור לסרטון הטאבון.

> האתר ציבורי (כל מי שיש לו את הקישור יכול לראות). הוספנו `noindex` כדי שגוגל לא יאנדקס אותו, אבל **לא לשים קודים של דלת/כספת**. את אלה שולחים בהודעה האישית ביום ההגעה.

## אחסון: GitHub Pages + tsuqim.bokish-tech.com
1. ב־GitHub: Settings → Pages → Source: `Deploy from a branch`, ענף `main`, תיקייה `/ (root)`.
2. ב־Cloudflare, בדומיין bokish-tech.com → DNS → Records → Add record:
   `CNAME` · שם: `tsuqim` · ערך: `abokish.github.io` · Proxy status: **DNS only** (ענן אפור).
3. חוזרים ל־Settings → Pages → Custom domain: `tsuqim.bokish-tech.com` → Save. מחכים שהדומיין יאומת, ומסמנים `Enforce HTTPS`.
   (גיטהאב יוסיף בעצמו קובץ `CNAME` לריפו. לא להוסיף אותו ידנית לפני שה־DNS מוגדר, אחרת האתר יפסיק לעבוד עד שהרשומה תעבוד.)
4. הכתובות הישנות ב־abokish.github.io/stay יפנו אוטומטית לכתובת החדשה.

## אחסון חלופי

### 1. Netlify Drop: הכי פשוט, בלי ידע טכני
1. נכנסים ל־https://app.netlify.com/drop
2. גוררים את כל התיקייה `zuqim-site`.
3. מקבלים כתובת כמו `zuqim-hemp.netlify.app` (אפשר לשנות שם ב־Site settings).
4. עדכון: גוררים שוב את התיקייה (Deploys → drag and drop).

### 2. GitHub Pages: חינם לגמרי, גרסאות, וגם אני יכול לעדכן לכם
1. פותחים חשבון ב־github.com ויוצרים repository ציבורי, למשל `zuqim`.
2. Add file → Upload files → מעלים את תוכן התיקייה.
3. Settings → Pages → Source: `main` / root → Save.
4. הכתובת: `https://<שם-משתמש>.github.io/zuqim/`

### 3. Cloudflare Pages
כמו Netlify (גם אפשר לגרור תיקייה), עם רשת מהירה מאוד בישראל. https://pages.cloudflare.com

**דומיין משלכם (לא חובה):** כ־50 ₪ לשנה, למשל `zuqim-hemp.co.il`, ומחברים לכל אחת מהאפשרויות למעלה.

## הקישורים לכל יחידה
האתר אחד, והקישור קובע איזו יחידה נפתחת:
- הבית הגדול: `https://abokish.github.io/stay/guide/#house`
- סטודיו 36: `https://abokish.github.io/stay/guide/#studio`

## הודעות וואטסאפ מוכנות

**הבית הגדול**
```
היי! איזה כיף שאתם מגיעים אלינו לצוקים 🌵
כל מה שצריך לדעת: איך מגיעים, איך הבית עובד, הבריכה, ומה עושים באזור:
https://abokish.github.io/stay/guide/#house

בבקשה העבירו את הקישור לכל מי שמגיע איתכם 🙏

🍕 לפני שמדליקים את הטאבון: דברו עם אסף, חשוב!
🌙 צוקים ישוב שקט: אחרי 22:00 מנמיכים, ומכבים אורות בחוץ כדי לראות כוכבים.
כניסה מ־16:00. תעדכנו אותנו כשיש לכם שעת הגעה משוערת.
נתראה בקרוב, הילה ואסף
```

**סטודיו 36**
```
היי! מחכים לכם בסטודיו 36 על הגג 🌅
הוראות הגעה, Wi-Fi, הבריכה ומה עושים בערבה:
https://abokish.github.io/stay/guide/#studio

שימו לב: יש 26 מדרגות עד היחידה. אם יש מזוודות כבדות, תגידו ונעזור.
טיפ: שעה לפני השקיעה, דקת הליכה עד שפת הצוק ומשם למטה לוואדי.
נתראה, הילה ואסף
```

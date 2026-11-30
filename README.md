# Real Lab - Fitness & Calorie Profile Tracker

INFR3120 Assignment 3 - a CRUD web app built with **Node.js, Express, MongoDB/Mongoose and EJS**.

Real Lab turns a person's age, height, weight, activity level and goal into a daily calorie target. Each profile is saved in MongoDB and can be viewed, edited and deleted.

> Live site: https://assignment-3-z6sb.onrender.com
> GitHub repo: https://github.com/Ebube792/Assignment-3.git

## Features

- **Create** a profile (the server checks the rules and calculates the calories)
- **Read** a public list of all profiles at `/profiles`
- **Update** a profile (calories are recalculated)
- **Delete** a profile with a confirmation pop-up
- Splash home page and a shared header and footer (EJS partials)

## Tech

| Part | Tool |
|---|---|
| Server | Node.js + Express |
| Database | MongoDB Atlas + Mongoose |
| Pages | EJS templates |
| Styling | **Our own custom CSS** (`public/css/styles.css`) on top of Bootstrap 5.3 |
| Secrets | dotenv + `.gitignore` |

## Run it locally

```bash
npm install
cp .env.example .env      # Windows: copy .env.example .env
# open .env and paste your MongoDB Atlas connection string
npm run seed              # optional: adds 4 sample profiles
npm start                 # http://localhost:3000
```

## Keeping the password safe

- The database password is only in `.env`, which is listed in `.gitignore` and never committed.
- `config/config.js` reads `.env`, so **no credentials are in `app.js`**.
- `.env.example` has placeholders only.

## Files

```
app.js                      starts the server
config/config.js, db.js     reads .env, connects to MongoDB
models/Profile.js           profile rules + calorie maths
controllers/                create, read, update, delete logic
routes/                     URL -> controller
views/                      EJS pages and shared header/footer
public/                     CSS and logo
scripts/seed.js             sample data
docs/                       project plan (Word)
```

## Credits and external code

| What was used? | The source of how i got it | How and where did i use it? |
| Real Lab idea and logo | Our INFR3120 class project (web-project-1) | Class project code may be reused |
| Bootstrap 5.3.3 | https://getbootstrap.com (MIT licence) | Layout, table, forms, pop-up (CDN) |
| Mifflin-St Jeor equation | Mifflin et al., 1990 (published formula) | Calorie maths, written from the equation |

All other code was written for this assignment and is commented. Calorie estimates are not medical advice.

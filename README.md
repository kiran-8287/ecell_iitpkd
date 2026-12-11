# E-Cell IIT Palakkad

The official website of the Entrepreneurship Cell at IIT Palakkad. Students can explore E-Cell activities, meet the team, and learn how SURGE (Startup Upscaling and Resource Growth Engine) helps them turn ideas into startups.

| Page | Path | What you’ll find |
| --- | --- | --- |
| Home | `/#/` | The E-Cell vision, SURGE, featured activities, upcoming events, and the team |
| Events | `/#/allevents` | The activity catalogue, including Start Tank, Startup Expo, hackathons, and workshops |
| Contact | `/#/contact` | A form for sending a message to the E-Cell team |

## Run locally

Use Node.js 22 or newer and npm. Install dependencies and start the development servers from the repository root.

```bash
npm run install:all
npm run dev
```

By default, Vite serves the [site](http://localhost:5173) on port `5173` and Express uses port `3000`. Open the API’s [health endpoint](http://localhost:3000/health) to check that Express is running. It should return JSON with `status` set to `ok`.

For page and styling changes, you can run `npm run dev:frontend` by itself. Email delivery requires the setup below.

## Configure the contact form

To test delivery locally, create `Backend/.env` with a Gmail address and its app password. The backend sends messages to the inbox configured in `EMAIL_USER`.

```dotenv
EMAIL_USER=your-test-inbox@gmail.com
EMAIL_PASS=your-gmail-app-password
```

The local frontend and backend already use the addresses below. Add overrides when you change ports or connect to a deployed service. Restart the dev servers after changing a local `.env` file. See the [environment template](.env.example) for the full set of example values.

| Variable | Local file | Default or purpose |
| --- | --- | --- |
| `VITE_API_URL` | `frontend/.env` | `http://localhost:3000`. Use the API base URL, without `/submit`. |
| `FRONTEND_URL` | `Backend/.env` | `http://localhost:5173`. Use the exact origin shown in the browser, including its scheme and port. |
| `PORT` | `Backend/.env` | `3000`. The port Express listens on. |
| `EMAIL_USER` | `Backend/.env` | Gmail inbox used to send and receive contact messages. |
| `EMAIL_PASS` | `Backend/.env` | Gmail app password. Store it in the backend environment or the hosting service’s secret settings. |

The contact page sends a JSON request to `POST /submit`. It requires a name and message. An email address is optional and lets the team reply directly. If you can load `/health` but can’t submit the form, check the browser’s network response and the backend terminal. An origin error usually means `FRONTEND_URL` differs from the site URL. A `500` response from `/submit` indicates that email delivery failed.

## Where to make changes

The [frontend](frontend/) uses React 19, Vite, React Router, and CSS. Swiper powers the activity carousel, and WebGL renders the animated hero. The [Express server](Backend/server.js) handles health checks and sends contact emails through Nodemailer. Team and event content live in the frontend source.

Each route has its own folder under `frontend/src/pages/`. Shared components are grouped under `frontend/src/components/`. Images and icons are grouped by purpose in [frontend/src/assets](frontend/src/assets/).

| To update | Start here |
| --- | --- |
| Home page copy, SURGE, or the vision section | [Home.jsx](frontend/src/pages/home/Home.jsx) |
| Upcoming events | [EventFeed.jsx](frontend/src/components/events/EventFeed.jsx). Set an event’s start time with an explicit `+05:30` offset for IST. The feed shows future events in date order. |
| Featured event slides | [Carousel.jsx](frontend/src/components/events/Carousel.jsx) and [event images](frontend/src/assets/events/) |
| Full event catalogue | [AllEvents.jsx](frontend/src/pages/events/AllEvents.jsx) |
| Team names, roles, contacts, and photos | [teamData26.js](frontend/src/data/teamData26.js) and [team photos](frontend/src/assets/team/2026/). Match the image filename exactly, including case. |
| Navigation, routes, and footer links | [Navbar.jsx](frontend/src/components/layout/Navbar.jsx), [App.jsx](frontend/src/App.jsx), and [Footer.jsx](frontend/src/components/layout/Footer.jsx) |
| Contact form or email delivery | [Contacts.jsx](frontend/src/pages/contact/Contacts.jsx) and [server.js](Backend/server.js) |

## Common commands

Run these from the repository root.

| Command | What it does |
| --- | --- |
| `npm run install:all` | Installs dependencies for the root, frontend, and backend |
| `npm run dev` | Starts both development servers |
| `npm run dev:frontend` | Starts Vite only |
| `npm run dev:backend` | Starts Express in watch mode |
| `npm run lint` | Checks the frontend with ESLint |
| `npm run build` | Builds the production frontend into `frontend/dist/` |
| `npm run start:frontend` | Previews the built frontend locally after `npm run build` |

## Deployment

| Service | Project directory | Configuration |
| --- | --- | --- |
| Vercel | `frontend` | Set `VITE_API_URL` to the Render service URL. The frontend build reads this value. |
| Render | `Backend` | Set `FRONTEND_URL` to the public site origin and configure the Gmail credentials. Render starts Express with `npm start`. |

After deployment, check `/health` on the Render service and submit a test message through the public contact page. Follow the [deployment guide](DEPLOYMENT.md) for the setup steps.

## License

MIT

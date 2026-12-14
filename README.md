# Portfolio 2.0 - Ashish Kumar Singh

Parcel + React 19 + Tailwind v4 + Framer Motion. Below-the-fold sections and the chatbot are lazy-loaded.

```
npm install
npm start        # dev server
npm run build    # production build in dist/
```

All content lives in `src/utils/data.js` and feeds both the site and the chatbot.
Things worth customising: each project's `repo` URL (currently your GitHub repositories tab), the iGamesTech description,
and the certification links (they open your LinkedIn certifications page).

The chatbot (`src/utils/botEngine.js`) runs offline. To upgrade it to a real LLM, send the question plus `data.js`
to a small Express route that calls Gemini or Claude, and keep the API key on the server.

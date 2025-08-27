# PaaS Sample App (Render)

## Run Locally
```bash
npm install
npm start
```
Visit: http://localhost:3000

---

## Deploy to Render
1. Push this repo to GitHub.
2. Connect GitHub repo to Render Dashboard.
3. Render auto-detects Node.js → deploy.
4. Add a **PostgreSQL Database** in Render → environment variable `DATABASE_URL` auto-set.
5. App URL will look like:
   ```
   https://paas-sample-render.onrender.com
   ```

---

## ✅ Expected Output
At `/` you’ll see:
```
✅ Hello from Render PaaS Sample App!
DB Time: 2025-08-27T10:21:45.123Z
```

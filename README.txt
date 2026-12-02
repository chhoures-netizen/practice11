Practice 11 - Deploying Your Application
Name: Ethan Chhour

Platform I Used:
I used Render (free tier) because it was a simpler setup than AWS for a Node.js app.

My Deployment Process (key steps):
1. I made sure my package.json had a start script: "start": "node server.js".
2. I put my project files in a GitHub repo.
3. On Render, I clicked "New" and then "Web Service" and connected my GitHub repo.
4. For the settings I put:
   - Build Command: npm install
   - Start Command: npm start
5. I picked the free plan and clicked "Deploy Web Service".
6. Render installed everything and built my app, then gave me a live URL.
7. I opened the URL in my browser to check that my dashboard showed up.

Issues I Ran Into and How I Fixed Them:
- At first my app would not start because I had the port set to just 3000.
  I fixed it by using process.env.PORT so Render can pick the port for me.
- My people list did not show at first because I spelled the fetch link wrong.
  I checked the console, found my typo, and fixed the URL.

Files in this folder:
- server.js (my node server)
- package.json (project info and start script)
- index.html (the dashboard page)
- style.css (the styles)
- app.js (the dashboard code)

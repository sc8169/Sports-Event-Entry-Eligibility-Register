SPORTS EVENT ENTRY ELIGIBILITY REGISTER
React frontend + Python Flask backend + MongoDB

REQUIREMENTS
- Python 3.10 or newer
- Node.js and npm
- MongoDB Community Server running locally

1) START MONGODB
If MongoDB is installed as a Windows service, open CMD as Administrator:
    net start MongoDB

2) START BACKEND
Open CMD:
    cd C:\Users\Shradda\Sports_Event_Register\backend
    python -m venv venv
    venv\Scripts\activate
    pip install -r requirements.txt
    python app.py

Backend:
    http://127.0.0.1:5000/
Health check:
    http://127.0.0.1:5000/api/health

3) START FRONTEND
Open a second CMD:
    cd C:\Users\Shradda\Sports_Event_Register\frontend
    npm install
    npm start

Frontend:
    http://localhost:3000/

ADD YOUR MEDIA FILES
Put your own image files here:
    frontend/public/images/background.jpg
    frontend/public/images/sports1.jpg
    frontend/public/images/sports2.jpg
    frontend/public/images/sports3.jpg
    frontend/public/images/sports4.jpg

Put your own MP4 video here:
    frontend/public/videos/sports.mp4

The page layout and slideshow work without local images, but add these files
to show your chosen stadium background, sports photos and video.

MONGODB
Database: Sports_Event_Register
Collection: users

SECURITY NOTE
Change SECRET_KEY in backend/.env before deployment. This sample is for
local academic development. Do not deploy Flask debug mode publicly.

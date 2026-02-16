@echo off
echo Starting Smart Campus GIS System...

start cmd /k "cd backend && npm start"
start cmd /k "cd frontend && npm run dev"

echo Servers starting... 
echo Backend running on http://localhost:5000
echo Frontend running on http://localhost:5173
echo.
pause

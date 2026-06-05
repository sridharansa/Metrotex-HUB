@echo off
echo.
echo ================================================
echo    MetroTex Hub - Starting Local Server
echo ================================================
echo.
echo Starting web server on port 8000...
echo.
echo Open your browser and visit:
echo.
echo    http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.
echo ================================================
echo.

python -m http.server 8000

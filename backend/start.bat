@echo off
echo ================================
echo Autobiography App - Backend
echo ================================
echo.

echo Installing dependencies...
pip install -r requirements-simple.txt
echo.

echo Initializing database...
python init_db.py
echo.

echo Starting server...
echo Backend will be available at: http://localhost:8000
echo API Docs at: http://localhost:8000/docs
echo.
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

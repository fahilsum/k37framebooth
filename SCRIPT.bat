@echo off
set OUTPUT_FILE=project_structure.txt

echo Mengambil struktur folder...
:: Perintah tree dengan filter findstr untuk mengecualikan folder
tree /f /a | findstr /v /i "node_modules .git" > %OUTPUT_FILE%

echo Selesai! Hasil disimpan di %OUTPUT_FILE%
pause

@echo off
setlocal

set "CLOUDSDK_CONFIG=%TEMP%\gcloud-dressobj"
echo Utilisation de la configuration gcloud isolee : %CLOUDSDK_CONFIG%

echo.
call gcloud projects describe dressobj --format="value(projectId)" >nul 2>&1
if errorlevel 1 (
    echo [1/4] Connexion a Google Cloud ^(utilisez ledouarin.benoit@gmail.com^)...
    call gcloud auth login --no-launch-browser
    if errorlevel 1 exit /b %errorlevel%
) else (
    echo [1/4] Session deja valide avec acces au projet dressobj.
)

echo.
echo [2/4] Selection du projet dressobj...
call gcloud config set project dressobj
if errorlevel 1 exit /b %errorlevel%

echo.
echo [3/4] Verification de l'acces au projet dressobj...
call gcloud projects describe dressobj --format="value(projectId)"
if errorlevel 1 (
    echo ERREUR: le compte connecte n'a toujours pas acces au projet dressobj.
    exit /b %errorlevel%
)

echo.
echo [4/4] Lancement du build et du deploiement de cmr-website...
call gcloud builds submit --tag gcr.io/dressobj/cmr-website --project dressobj
if errorlevel 1 exit /b %errorlevel%

call gcloud run deploy cmr-website --image gcr.io/dressobj/cmr-website --platform managed --region europe-west1 --allow-unauthenticated --project dressobj
if errorlevel 1 exit /b %errorlevel%

echo.
echo Deploiement de cmr-website termine avec succes.
endlocal

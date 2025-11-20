Prueba Técnica – Fullstack Developer (.NET + Next.js)

Descripción:

Este proyecto fue desarrollado como parte de la prueba técnica para Million Luxury.
Incluye un backend en .NET 8, una base de datos MongoDB, y un frontend en Next.js con filtros, subida de archivos a Cloudinary y panel de administración de propiedades.

Backend

-.NET 8 (Web API)
-MongoDB
-C#
-Swagger

Frontend

-Next.js 14 (App Router)
-React Hooks
-TailwindCSS
-Cloudinary (subir images)

Instrucciones para ejecutar el Backend

1. Entrar a la carpeta:
cd backend

2. Restaurar paquetes:
dotnet restore

3. Ejecutar:
dotnet run

4. Variables necesarias (appsettings.json)
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "MongoDB": {
    "ConnectionString": "mongodb+srv://miabueloelmejor_db_user:6DBLuar6RdKm8y5A@cluster0.pj6cfcl.mongodb.net/?appName=Cluster0",
    "DatabaseName": "RealEstateDb",
    "CollectionName": "Properties"
  },
  "AllowedHosts": "*"
}

-------------------------------------
Instrucciones para ejecutar el Frontend
 1. Entrar a la carpeta:
 cd frontend

 2. Instalar dependencias:
 npm install

 3. Ejecutar:
 npm run dev


# On part de l'image de NodeJS v18 (en gros a peu près la dernière version)
FROM node:18

# Copie les fichiers nécessaires pour installer les dependances
COPY frontend/package*.json ./

# Installe les dependances
RUN npm install

# Creer le dossier de travail
WORKDIR /app

# next js port 3000 (http://localhost:3000)
EXPOSE 3000

# start dev server (pas de build pour le dev & permet le reload instant)
CMD ["npm", "run", "dev"]
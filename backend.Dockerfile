# On part de l'image php apache
# https://www.howtogeek.com/devops/how-to-use-docker-to-containerise-php-and-apache/
FROM php:8.4-apache

# Installer extensions MySQL pour PHP
# https://stackoverflow.com/questions/44603941/how-to-enable-pdo-mysql-in-the-php-docker-image
RUN docker-php-ext-install mysqli

# dossier de travail
WORKDIR /var/www/html

# Copie des fichiers du backend vers le container
COPY backend/ /var/www/html/

# port d’Apache (http://localhost:8080 demandé dans le sujet)
EXPOSE 80
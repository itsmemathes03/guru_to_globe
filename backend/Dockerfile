FROM php:8.2-apache

RUN docker-php-ext-install pdo pdo_mysql && \
    a2enmod rewrite

RUN apt-get update && apt-get install -y \
    libzip-dev unzip git && \
    docker-php-ext-install zip

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

COPY composer.json composer.lock ./
RUN composer install --no-dev --optimize-autoloader --no-interaction

COPY . .

COPY public/ /var/www/html/public/

RUN chown -R www-data:www-data /var/www/html && \
    chmod -R 755 /var/www/html/storage 2>/dev/null || true

RUN echo '<VirtualHost *:80>\n\
    DocumentRoot /var/www/html/public\n\
    <Directory /var/www/html/public>\n\
        Options Indexes FollowSymLinks\n\
        AllowOverride All\n\
        Require all granted\n\
    </Directory>\n\
</VirtualHost>' > /etc/apache2/sites-available/000-default.conf

#!/bin/sh
# Gera a página de hello world a partir do template, com o ambiente atual.
# Executado pelo entrypoint da imagem nginx (/docker-entrypoint.d/).
set -e
envsubst '${APP_NAME} ${APP_ENV}' < /opt/app/index.html.template > /usr/share/nginx/html/index.html

# Hello World base do Nalico (Docker First).
# O entrypoint do nginx executa 40-render-hello.sh, que gera index.html
# a partir do template usando APP_ENV e APP_NAME do arquivo .env.<ambiente>.
FROM nginx:1.27-alpine

COPY app/index.html.template /opt/app/index.html.template
COPY app/40-render-hello.sh /docker-entrypoint.d/40-render-hello.sh
RUN chmod +x /docker-entrypoint.d/40-render-hello.sh
EXPOSE 80

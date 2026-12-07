FROM nginx:alpine
COPY index.html /usr/share/nginx/html/index.html
# Tuwing magsisimula ang container:
# 1) isulat ang API_URL sa config.js
# 2) makinig sa $PORT ng Railway (80 kung wala, gaya sa docker compose)
CMD ["sh", "-c", "echo \"window.API_URL='$API_URL';\" > /usr/share/nginx/html/config.js && sed -i \"/listen/s/80;/${PORT:-80};/\" /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]

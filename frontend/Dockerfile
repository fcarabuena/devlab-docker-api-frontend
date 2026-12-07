FROM nginx:alpine
COPY index.html /usr/share/nginx/html/index.html
# Isulat ang API_URL sa config.js tuwing magsisimula ang container
CMD ["sh", "-c", "echo \"window.API_URL='$API_URL';\" > /usr/share/nginx/html/config.js && nginx -g 'daemon off;'"]

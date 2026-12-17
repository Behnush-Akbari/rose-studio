FROM nginx:alpine

COPY index.html admin.html styles.css app.js admin.js /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

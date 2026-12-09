FROM nginx:alpine

# Copy static site assets into nginx web root
COPY index.html /usr/share/nginx/html/
COPY themes.css /usr/share/nginx/html/
COPY manifest.json /usr/share/nginx/html/
COPY icon.svg /usr/share/nginx/html/
COPY sw.js /usr/share/nginx/html/
COPY shows/ /usr/share/nginx/html/shows/
COPY images/ /usr/share/nginx/html/images/

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

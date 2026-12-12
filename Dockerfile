FROM nginx:alpine

# Copy static site assets into nginx web root
COPY index.html /usr/share/nginx/html/
COPY themes.css lore-config.js auth-sync.js show-intro.js archive-loader.js library-sync.js archive-index.js sw.js manifest.json icon.svg /usr/share/nginx/html/
COPY shows/ /usr/share/nginx/html/shows/
COPY images/ /usr/share/nginx/html/images/

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

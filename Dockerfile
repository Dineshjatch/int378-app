FROM node:24-alpine
WORKDIR /app
COPY *.js ./
EXPOSE 3000
CMD [ "node", "app.js" ]
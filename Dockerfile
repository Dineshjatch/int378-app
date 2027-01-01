FROM node:18.0.0-alpine
WORKDIR /app
COPY *.js ./
EXPOSE 3000
CMD [ "node", "app.js" ]
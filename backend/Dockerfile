FROM node:20-slim

WORKDIR /app

COPY package*.json ./
RUN npm install
COPY . .
RUN touch db.json

EXPOSE 3000

CMD ["node","server.js"]
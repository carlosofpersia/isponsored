FROM node:22-alpine

EXPOSE 4200

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

CMD [ "npm", "run", "start:prod" ]
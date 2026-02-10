FROM node:14-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm init -y

COPY . .

CMD [ "node", "index.js" ]

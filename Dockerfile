FROM node:lts-alpine3.24
WORKDIR /var/www/vhosts/anorimoicd.gr/httpdocs
COPY package*.json .
RUN npm ci
COPY . .
CMD ["npm", "run", "dev", "--", "--host"]
EXPOSE 5173

FROM node:20-alpine

# create app directory
WORKDIR /usr/src/app

# copy package.json and package-lock if exists
COPY package.json package-lock.json ./

# install deps
RUN npm ci --production

# copy app source
COPY . .

# expose port
EXPOSE 3000

CMD ["node", "index.js"]

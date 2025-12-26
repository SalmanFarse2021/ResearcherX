FROM node:18-alpine

WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/api/package.json ./apps/api/
COPY apps/web/package.json ./apps/web/
COPY packages/shared/package.json ./packages/shared/

RUN npm install

COPY . .

# Build shared first
RUN cd packages/shared && npm run build

# Build API
WORKDIR /app/apps/api
RUN npm run build

EXPOSE 4000

CMD ["npm", "start"]

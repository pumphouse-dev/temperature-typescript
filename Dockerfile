FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && chown -R 10001:10001 /app
USER 10001
CMD ["node", "dist/src/server.js"]

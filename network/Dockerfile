FROM node:22-alpine
WORKDIR /app/network
COPY network/package*.json ./
RUN npm ci --omit=dev --ignore-scripts --no-fund --no-audit
COPY network/server.mjs ./
COPY calendar.mjs ApexGP.html /app/
USER node
CMD ["node","server.mjs"]

FROM node:20-alpine

WORKDIR /app

# Install deps first (better caching)
COPY package*.json ./
RUN npm ci --omit=dev

# Copy rest of the app
COPY . .

# App runs on 4005 internally
EXPOSE 4005

# Make sure prod mode is on
ENV NODE_ENV=production

CMD ["npm", "start"]

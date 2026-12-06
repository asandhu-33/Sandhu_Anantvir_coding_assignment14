# Build the optimized Create React App application.
FROM node:22-alpine AS build
WORKDIR /Sandhu_Anantvir_final_site
COPY package*.json ./
RUN HUSKY=0 npm ci --no-audit --no-fund
COPY . .
RUN npm run build

# Only the production site and web server are shipped.
FROM nginx:1.27-alpine
WORKDIR /Sandhu_Anantvir_final_site
COPY --from=build /Sandhu_Anantvir_final_site/build ./
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 5575
CMD ["nginx", "-g", "daemon off;"]

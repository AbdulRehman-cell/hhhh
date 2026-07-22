# Deployment Guide

Follow these steps to deploy your application to Render:

1. **Prepare your Repository**: Ensure your `server/index.js` is configured to serve static files from `client/dist`.
2. **Create Render Service**: 
   - Go to [Render](https://dashboard.render.com/) and click **New +** -> **Web Service**.
   - Connect your GitHub repository.
3. **Configure Environment**:
   - Set **Build Command**: `npm install && npm run build`
   - Set **Start Command**: `node server/index.js`
   - Add your `MONGO_URI` in the Environment Variables section.
4. **Deploy**: Click **Create Web Service**. Render will automatically detect the `render.yaml` if you choose "Deploy from Blueprint".

### Local Test
To test the production build locally:
```bash
npm run build
docker build -t hhhh-app .
docker run -p 3000:3000 hhhh-app
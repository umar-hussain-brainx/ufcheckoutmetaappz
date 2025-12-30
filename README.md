# Meta Checkout Webhook Handler

This Next.js application receives and logs webhook requests from Facebook Meta when users add items to cart through your custom checkout URL.

## Features

- ✅ Receives POST requests from Meta checkout
- ✅ Logs all request data (headers, body, query parameters)
- ✅ Web interface to view received requests
- ✅ Real-time request monitoring
- ✅ Ready for Vercel deployment

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Deployment to Vercel

### Option 1: Using Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Follow the prompts** to link your project and deploy.

### Option 2: Using Vercel Dashboard

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Go to [vercel.com](https://vercel.com)** and sign in

3. **Click "New Project"**

4. **Import your repository**

5. **Vercel will auto-detect Next.js** - just click "Deploy"

6. **Wait for deployment** and copy your deployment URL

## Configure Meta App

1. **Get your webhook URL:**
   - After deployment, your webhook URL will be: `https://your-app.vercel.app/api/meta-checkout`
   - You can also see this URL on the homepage of your deployed app

2. **Add to Facebook Meta App:**
   - Go to your Facebook Meta App settings
   - Navigate to the checkout configuration
   - Add your webhook URL in the "Custom Checkout URL" field
   - Save the configuration

3. **Test it:**
   - Try adding an item to cart in your Meta app
   - Check your webhook handler homepage to see the incoming request
   - Click on any request to see full details (headers, body, query params)

## API Endpoint

### POST `/api/meta-checkout`

Receives webhook requests from Meta checkout.

**Response:**
```json
{
  "success": true,
  "message": "Request received",
  "requestId": "1234567890",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### GET `/api/meta-checkout`

Returns all logged requests (last 50).

**Response:**
```json
{
  "success": true,
  "count": 5,
  "logs": [...]
}
```

## Viewing Requests

1. Visit your deployed app homepage
2. You'll see a list of all received requests
3. Click on any request to see:
   - Full request headers
   - Request body (JSON, form data, etc.)
   - Query parameters
   - Timestamp

## Notes

- Requests are stored in-memory (will reset on server restart)
- For production, consider using a database (PostgreSQL, MongoDB, etc.)
- The app automatically handles different content types (JSON, form data, text)
- All requests are also logged to the server console

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Environment Variables

No environment variables are required for basic functionality. Add them as needed for database connections or authentication.


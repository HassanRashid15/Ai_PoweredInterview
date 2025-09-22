# Deployment Guide

## Quick Deployment to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Add environment variable: `NEXT_PUBLIC_AIML_API_KEY`
   - Deploy!

## Environment Variables for Production

Make sure to set these environment variables in your deployment platform:

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_AIML_API_KEY` | Your AIML API key | Yes |

## Other Deployment Options

### Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `.next`
4. Add environment variables

### Railway
1. Connect your GitHub repository
2. Add environment variables
3. Deploy automatically

### AWS Amplify
1. Connect your GitHub repository
2. Set build settings
3. Add environment variables
4. Deploy

## Local Testing

Before deploying, test locally:

```bash
npm run build
npm start
```

## Production Checklist

- [ ] Environment variables set
- [ ] AIML API key configured
- [ ] Build passes without errors
- [ ] All pages load correctly
- [ ] API integration works
- [ ] Responsive design tested
- [ ] Print functionality works

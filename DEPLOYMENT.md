# Deployment Guide

Complete guide to deploy the ECommerceHub application to production.

## Quick Start - Vercel (Recommended)

Vercel is the recommended platform for Next.js applications.

### Prerequisites
- GitHub account
- Vercel account (free tier available)

### Steps

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit: Production-ready e-commerce app"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Vercel auto-detects Next.js and configures automatically

3. **Deploy**
   ```bash
   vercel deploy
   ```

4. **View Live**
   - Your app is now live at `https://[project-name].vercel.app`

### Custom Domain
1. In Vercel Dashboard → Settings → Domains
2. Add your custom domain
3. Update DNS records (instructions provided)

---

## Alternative Platforms

### AWS Amplify

1. **Build & Deploy**
   ```bash
   amplify add hosting
   amplify publish
   ```

2. **Configuration**
   - Next.js is automatically detected
   - Zero config deployment

### AWS EC2

1. **Setup Server**
   ```bash
   # SSH into EC2 instance
   ssh -i key.pem ec2-user@instance-ip
   
   # Install Node.js
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   nvm install 18
   
   # Clone repository
   git clone <repo-url>
   cd ecommerce-nextjs
   npm install
   npm run build
   ```

2. **Run with PM2**
   ```bash
   npm install -g pm2
   pm2 start npm --name ecommerce -- start
   pm2 startup
   pm2 save
   ```

3. **Setup Nginx**
   ```bash
   sudo yum install nginx
   sudo systemctl start nginx
   
   # Configure as proxy
   # /etc/nginx/conf.d/ecommerce.conf
   upstream nextjs_upstream {
     server localhost:3000;
   }
   
   server {
     listen 80;
     server_name yourdomain.com;
     
     location / {
       proxy_pass http://nextjs_upstream;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
     }
   }
   ```

4. **Enable HTTPS with Let's Encrypt**
   ```bash
   sudo yum install certbot python-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

### Docker Deployment

1. **Build Docker Image**
   ```bash
   docker build -t ecommerce:1.0 .
   ```

2. **Run Container**
   ```bash
   docker run -p 3000:3000 \
     -e NODE_ENV=production \
     ecommerce:1.0
   ```

3. **Docker Compose (Multiple Services)**
   ```yaml
   version: '3.8'
   services:
     app:
       build: .
       ports:
         - "3000:3000"
       environment:
         NODE_ENV: production
       depends_on:
         - db
     
     db:
       image: postgres:15
       environment:
         POSTGRES_PASSWORD: secret
   ```

4. **Deploy to Docker Hub**
   ```bash
   docker tag ecommerce:1.0 username/ecommerce:1.0
   docker push username/ecommerce:1.0
   ```

### Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create ecommerce-app

# Set environment
heroku config:set NODE_ENV=production

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### DigitalOcean App Platform

1. **Connect Repository**
   - Sign in to DigitalOcean
   - Create App
   - Select GitHub repository
   - Auto-detection: Next.js

2. **Configure Environment**
   ```yaml
   environment_slug: node-js
   build_command: npm run build
   run_command: npm start
   ```

3. **Deploy**
   - Click "Deploy App"
   - Wait for build and deployment

---

## Environment Variables

Create `.env.production.local` for production:

```env
# API Configuration
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_live_...

# Database
DATABASE_URL=postgresql://user:password@db.example.com/dbname

# Email Service
SENDGRID_API_KEY=SG_...

# Analytics
GOOGLE_ANALYTICS_ID=UA_...

# Features
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ENABLE_CHAT=false
```

---

## Pre-Deployment Checklist

✅ **Code Quality**
- [ ] Run linting: `npm run lint`
- [ ] TypeScript checks pass: `npm run build`
- [ ] No console errors/warnings
- [ ] Remove debug console.logs

✅ **Performance**
- [ ] Image optimization enabled
- [ ] No large unoptimized assets
- [ ] CSS is minified
- [ ] Bundle size checked

✅ **Security**
- [ ] No API keys in code
- [ ] All secrets in environment variables
- [ ] Input validation implemented
- [ ] CORS configured correctly
- [ ] HTTPS enforced

✅ **Testing**
- [ ] All pages load correctly
- [ ] Shopping cart works
- [ ] Checkout process functions
- [ ] Forms validate properly
- [ ] Responsive on mobile

✅ **Configuration**
- [ ] `package.json` versions locked
- [ ] `.env.example` created
- [ ] `.gitignore` updated
- [ ] Build succeeds locally
- [ ] Start command works

✅ **Content**
- [ ] Product images loaded
- [ ] Product data correct
- [ ] Contact information updated
- [ ] Social links valid
- [ ] Copyright year current

---

## Production Build

```bash
# Clean and build
rm -rf .next
npm run build

# Test production build locally
npm start

# Check bundle size
npm run analyze  # if webpack-bundle-analyzer installed
```

## Monitoring & Logs

### Vercel
- Dashboard shows real-time logs
- Performance analytics included
- Error tracking available
- Deployment history visible

### Custom Server
```bash
# View PM2 logs
pm2 logs ecommerce

# View Nginx logs
tail -f /var/log/nginx/error.log
tail -f /var/log/nginx/access.log

# System monitoring
top
df -h
```

## Scaling Considerations

- **CDN**: Use Cloudflare for edge caching
- **Database**: Consider managed services (AWS RDS, Supabase)
- **Images**: Use CDN like Cloudinary or AWS CloudFront
- **API Rate Limiting**: Implement with Upstash Redis
- **Load Balancing**: Use AWS ALB or Nginx

## Rollback Procedure

### Vercel
- Deployments dashboard shows history
- One-click rollback to previous version
- Version control through GitHub

### Manual Server
```bash
# Keep previous version
cp -r /app/ecommerce /app/ecommerce.backup

# Rollback if issues
rm -rf /app/ecommerce
mv /app/ecommerce.backup /app/ecommerce
pm2 restart ecommerce
```

## SSL/TLS Certificates

### Let's Encrypt (Free)
```bash
certbot certonly --standalone -d yourdomain.com
```

### AWS Certificate Manager
- Free for AWS resources
- Auto-renewal
- CloudFront integration

## Performance Optimization

1. **Enable Compression**
   ```nginx
   gzip on;
   gzip_types text/plain text/css application/json application/javascript;
   ```

2. **Set Cache Headers**
   ```nginx
   location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2)$ {
     expires 1y;
     add_header Cache-Control "public, immutable";
   }
   ```

3. **Enable Brotli**
   ```nginx
   brotli on;
   brotli_types text/plain text/css application/json application/javascript;
   ```

## Monitoring Tools

- **Vercel Analytics**: Built-in
- **Sentry**: Error tracking
- **New Relic**: APM monitoring
- **Datadog**: Comprehensive monitoring
- **LogRocket**: Session replay

## Backup Strategy

```bash
# Backup database
pg_dump -h db.example.com dbname > backup.sql

# Backup files
tar -czf backup.tar.gz /app/ecommerce

# Upload to S3
aws s3 cp backup.tar.gz s3://bucket-name/

# Schedule with cron
0 2 * * * /path/to/backup-script.sh
```

## Disaster Recovery

1. **Document Current Setup**
   - Deployment method
   - Environment variables
   - Database location
   - DNS records

2. **Test Recovery Process**
   - Practice deployment
   - Verify backups restore
   - Test failover

3. **Keep Runbooks**
   - Deployment steps
   - Troubleshooting guides
   - Escalation procedures

---

## Common Issues & Solutions

### Build Fails
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Slow Performance
- Enable compression
- Optimize images
- Use CDN
- Check database queries

### High Memory Usage
- Check for memory leaks
- Monitor Node.js processes
- Implement connection pooling

### SSL Certificate Issues
- Verify domain ownership
- Check certificate expiry
- Renew before expiration

---

## Support & Resources

- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Node.js Best Practices](https://nodejs.org/en/docs/guides/nodejs-docker-webapp/)
- [Docker Documentation](https://docs.docker.com)

---

**Last Updated**: July 28, 2026  
**Next.js Version**: 14.2.3  
**Node Version**: 18+

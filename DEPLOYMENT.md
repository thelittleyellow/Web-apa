# Deployment Guide

Complete deployment instructions for the Medical Physics Laboratory website.

## 📋 Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] Environment variables configured
- [ ] Database backup created
- [ ] Production MongoDB instance ready
- [ ] Domain name configured (if applicable)
- [ ] SSL certificates obtained

## 🌐 Deployment Option 1: Vercel + Render

Best for: Quick deployment with minimal configuration

### Frontend on Vercel

1. **Prepare Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure build settings:
     - **Framework Preset**: Create React App
     - **Root Directory**: `frontend`
     - **Build Command**: `yarn build`
     - **Output Directory**: `build`

3. **Environment Variables**
   Add in Vercel dashboard:
   ```
   REACT_APP_BACKEND_URL=https://your-backend-url.onrender.com
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live at `your-project.vercel.app`

### Backend on Render

1. **Setup MongoDB Atlas**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Create free cluster
   - Create database user
   - Get connection string

2. **Deploy to Render**
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect GitHub repository
   - Configure:
     - **Name**: medphys-backend
     - **Root Directory**: `backend`
     - **Environment**: Python 3
     - **Build Command**: `pip install -r requirements.txt`
     - **Start Command**: `uvicorn server:app --host 0.0.0.0 --port $PORT`

3. **Environment Variables**
   Add in Render dashboard:
   ```
   MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/
   DB_NAME=medphys_lab
   CORS_ORIGINS=https://your-frontend.vercel.app
   ```

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment
   - Backend will be live at `your-backend.onrender.com`

## 🚀 Deployment Option 2: Netlify + Railway

Best for: Alternative to Vercel/Render

### Frontend on Netlify

1. **Deploy to Netlify**
   - Go to [netlify.com](https://www.netlify.com)
   - Click "Add new site" → "Import existing project"
   - Connect GitHub
   - Configure:
     - **Base directory**: `frontend`
     - **Build command**: `yarn build`
     - **Publish directory**: `frontend/build`

2. **Environment Variables**
   ```
   REACT_APP_BACKEND_URL=https://your-backend.railway.app
   ```

### Backend on Railway

1. **Deploy to Railway**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Add MongoDB plugin
   - Configure:
     - **Root Directory**: `backend`
     - **Start Command**: `uvicorn server:app --host 0.0.0.0 --port $PORT`

2. **Environment Variables**
   Railway auto-configures MongoDB URL. Add:
   ```
   DB_NAME=medphys_lab
   CORS_ORIGINS=https://your-site.netlify.app
   ```

## 🏢 Deployment Option 3: DigitalOcean Droplet

Best for: Full control, custom domain

### Initial Server Setup

1. **Create Droplet**
   - Ubuntu 22.04 LTS
   - Minimum: 2GB RAM, 1 vCPU
   - Add SSH key

2. **Connect to Server**
   ```bash
   ssh root@your-server-ip
   ```

3. **Update System**
   ```bash
   apt update && apt upgrade -y
   ```

4. **Install Dependencies**
   ```bash
   # Python
   apt install python3 python3-pip python3-venv -y
   
   # Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
   apt install nodejs -y
   
   # Yarn
   npm install -g yarn
   
   # MongoDB
   wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | apt-key add -
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-6.0.list
   apt update
   apt install mongodb-org -y
   systemctl start mongod
   systemctl enable mongod
   
   # Nginx
   apt install nginx -y
   
   # Certbot (SSL)
   apt install certbot python3-certbot-nginx -y
   ```

### Deploy Application

1. **Clone Repository**
   ```bash
   cd /var/www
   git clone <your-repo-url> medphys-lab
   cd medphys-lab
   ```

2. **Setup Backend**
   ```bash
   cd backend
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   
   # Create .env file
   cat > .env << EOF
   MONGO_URL=mongodb://localhost:27017
   DB_NAME=medphys_lab
   CORS_ORIGINS=https://yourdomain.com
   EOF
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   
   # Create .env file
   cat > .env << EOF
   REACT_APP_BACKEND_URL=https://yourdomain.com
   EOF
   
   yarn install
   yarn build
   ```

4. **Setup PM2 for Backend**
   ```bash
   npm install -g pm2
   
   cd /var/www/medphys-lab/backend
   pm2 start "uvicorn server:app --host 0.0.0.0 --port 8001" --name medphys-backend
   pm2 startup
   pm2 save
   ```

5. **Configure Nginx**
   ```bash
   cat > /etc/nginx/sites-available/medphys-lab << 'EOF'
   server {
       listen 80;
       server_name yourdomain.com www.yourdomain.com;
       
       # Frontend
       location / {
           root /var/www/medphys-lab/frontend/build;
           try_files $uri $uri/ /index.html;
       }
       
       # Backend API
       location /api {
           proxy_pass http://localhost:8001;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       }
   }
   EOF
   
   ln -s /etc/nginx/sites-available/medphys-lab /etc/nginx/sites-enabled/
   nginx -t
   systemctl restart nginx
   ```

6. **Setup SSL with Let's Encrypt**
   ```bash
   certbot --nginx -d yourdomain.com -d www.yourdomain.com
   ```

### Firewall Configuration

```bash
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw enable
```

## 🔄 Updates and Maintenance

### Update Application

```bash
cd /var/www/medphys-lab
git pull

# Update backend
cd backend
source venv/bin/activate
pip install -r requirements.txt
pm2 restart medphys-backend

# Update frontend
cd ../frontend
yarn install
yarn build
```

### Database Backup

```bash
# Backup
mongodump --db medphys_lab --out /backup/$(date +%Y%m%d)

# Restore
mongorestore --db medphys_lab /backup/20241119/medphys_lab
```

### Monitor Logs

```bash
# Backend logs
pm2 logs medphys-backend

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log

# MongoDB logs
tail -f /var/log/mongodb/mongod.log
```

## 🔐 Security Hardening

1. **Add Authentication to Admin Dashboard**
   - Implement JWT authentication
   - Add login page
   - Protect admin routes

2. **Rate Limiting**
   ```python
   # Add to backend/server.py
   from slowapi import Limiter
   from slowapi.util import get_remote_address
   
   limiter = Limiter(key_func=get_remote_address)
   app.state.limiter = limiter
   
   @api_router.post("/contact")
   @limiter.limit("5/minute")
   async def submit_contact(request: Request, input: ContactSubmissionCreate):
       # ... existing code
   ```

3. **Input Sanitization**
   ```bash
   pip install bleach
   ```
   
   ```python
   import bleach
   
   @api_router.post("/contact")
   async def submit_contact(input: ContactSubmissionCreate):
       clean_message = bleach.clean(input.message)
       # ... use clean_message
   ```

4. **Environment Variables**
   - Never commit `.env` files
   - Use strong MongoDB passwords
   - Rotate API keys regularly

## 📊 Monitoring

### Setup Monitoring (Optional)

```bash
# Install monitoring tools
apt install htop iotop -y

# Setup PM2 monitoring
pm2 install pm2-logrotate
```

### Health Checks

```bash
# Check backend
curl https://yourdomain.com/api/

# Check database
mongo --eval "db.adminCommand('ping')"

# Check Nginx
systemctl status nginx
```

## 🐛 Troubleshooting

### Backend Not Starting
```bash
pm2 logs medphys-backend
cd /var/www/medphys-lab/backend
source venv/bin/activate
python -c "from server import app; print('OK')"
```

### Frontend Not Loading
```bash
ls -la /var/www/medphys-lab/frontend/build
nginx -t
systemctl restart nginx
```

### Database Connection Issues
```bash
systemctl status mongod
mongo --eval "db.version()"
# Check MONGO_URL in .env
```

### CORS Errors
- Verify `CORS_ORIGINS` in backend `.env`
- Check `REACT_APP_BACKEND_URL` in frontend `.env`
- Ensure both use same protocol (http/https)

## 📱 Domain Configuration

1. **Point Domain to Server**
   - A Record: `yourdomain.com` → `your-server-ip`
   - A Record: `www.yourdomain.com` → `your-server-ip`

2. **Wait for DNS Propagation**
   ```bash
   nslookup yourdomain.com
   ```

3. **Verify SSL**
   ```bash
   certbot certificates
   ```

## ✅ Post-Deployment Checklist

- [ ] Website loads correctly
- [ ] All pages accessible
- [ ] Contact form working
- [ ] Admin dashboard functional
- [ ] API endpoints responding
- [ ] Database connected
- [ ] SSL certificate valid
- [ ] Mobile responsive
- [ ] Performance optimized
- [ ] Backups configured
- [ ] Monitoring setup

---

**For support, contact: medphys.lab@unhas.ac.id**
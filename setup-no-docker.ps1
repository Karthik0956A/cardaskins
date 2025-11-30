# CardaSkins - Setup Without Docker
# This script helps configure MongoDB, Redis, and Blockfrost

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  CardaSkins - Setup (No Docker)" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check MongoDB
Write-Host "Step 1: MongoDB Setup" -ForegroundColor Yellow
Write-Host "=====================" -ForegroundColor Yellow
Write-Host ""

$mongoRunning = $false
try {
    $result = mongosh --eval "db.version()" --quiet 2>$null
    if ($result -match "MongoDB" -or $result -match "version") {
        Write-Host "✓ MongoDB is already running!" -ForegroundColor Green
        $mongoRunning = $true
        $mongoUri = "mongodb://localhost:27017/cardaskins"
    }
} catch {
    $mongoRunning = $false
}

if (-not $mongoRunning) {
    Write-Host "✗ MongoDB is NOT running" -ForegroundColor Red
    Write-Host ""
    Write-Host "Choose MongoDB option:" -ForegroundColor Cyan
    Write-Host "  1. Use MongoDB Atlas (Cloud - Free, Recommended)" -ForegroundColor White
    Write-Host "  2. Install MongoDB locally" -ForegroundColor White
    Write-Host ""
    $mongoChoice = Read-Host "Enter choice (1 or 2, or 'skip' to continue)"
    
    if ($mongoChoice -eq "1") {
        Write-Host ""
        Write-Host "MongoDB Atlas Setup:" -ForegroundColor Cyan
        Write-Host "1. Sign up: https://www.mongodb.com/cloud/atlas/register" -ForegroundColor White
        Write-Host "2. Create free cluster (M0)" -ForegroundColor White
        Write-Host "3. Create database user" -ForegroundColor White
        Write-Host "4. Whitelist IP: 0.0.0.0/0 (for development)" -ForegroundColor White
        Write-Host "5. Get connection string" -ForegroundColor White
        Write-Host ""
        $mongoUri = Read-Host "Paste MongoDB Atlas connection string"
        if ($mongoUri) {
            $mongoRunning = $true
            Write-Host "✓ MongoDB Atlas configured" -ForegroundColor Green
        }
    } elseif ($mongoChoice -eq "2") {
        Write-Host ""
        Write-Host "Local MongoDB Installation:" -ForegroundColor Cyan
        Write-Host "Download: https://www.mongodb.com/try/download/community" -ForegroundColor White
        Write-Host "After installation, MongoDB will run as a Windows service" -ForegroundColor White
        Write-Host ""
        $installMongo = Read-Host "Have you installed MongoDB? (yes/no)"
        if ($installMongo -eq "yes") {
            $mongoUri = "mongodb://localhost:27017/cardaskins"
            Write-Host "Using local MongoDB URI: $mongoUri" -ForegroundColor Yellow
        }
    } else {
        $mongoUri = "mongodb://localhost:27017/cardaskins"
        Write-Host "Using default MongoDB URI (will need to install later)" -ForegroundColor Yellow
    }
} else {
    $mongoUri = "mongodb://localhost:27017/cardaskins"
}

# Check Redis
Write-Host ""
Write-Host "Step 2: Redis Setup" -ForegroundColor Yellow
Write-Host "===================" -ForegroundColor Yellow
Write-Host ""

$redisRunning = $false
try {
    $result = redis-cli ping 2>$null
    if ($result -eq "PONG") {
        Write-Host "✓ Redis is already running!" -ForegroundColor Green
        $redisRunning = $true
    }
} catch {
    $redisRunning = $false
}

if (-not $redisRunning) {
    Write-Host "✗ Redis is NOT running" -ForegroundColor Red
    Write-Host ""
    Write-Host "Choose Redis option:" -ForegroundColor Cyan
    Write-Host "  1. Use Redis Cloud (Free, Recommended)" -ForegroundColor White
    Write-Host "  2. Install Redis locally" -ForegroundColor White
    Write-Host ""
    $redisChoice = Read-Host "Enter choice (1 or 2, or 'skip' to continue)"
    
    if ($redisChoice -eq "1") {
        Write-Host ""
        Write-Host "Redis Cloud Setup:" -ForegroundColor Cyan
        Write-Host "1. Sign up: https://redis.com/try-free/" -ForegroundColor White
        Write-Host "2. Create free database" -ForegroundColor White
        Write-Host "3. Get connection details" -ForegroundColor White
        Write-Host ""
        $redisHost = Read-Host "Enter Redis Host"
        $redisPort = Read-Host "Enter Redis Port"
        $redisPassword = Read-Host "Enter Redis Password (or press Enter if none)"
        
        if ($redisHost -and $redisPort) {
            $redisRunning = $true
            Write-Host "✓ Redis Cloud configured" -ForegroundColor Green
            # Will update .env file below
        }
    } elseif ($redisChoice -eq "2") {
        Write-Host ""
        Write-Host "Local Redis Installation:" -ForegroundColor Cyan
        Write-Host "Download: https://github.com/microsoftarchive/redis/releases" -ForegroundColor White
        Write-Host "Or use WSL: wsl sudo apt install redis-server" -ForegroundColor White
        Write-Host ""
        Write-Host "After installation, start Redis with: redis-server" -ForegroundColor White
    }
}

# Blockfrost API
Write-Host ""
Write-Host "Step 3: Blockfrost API Configuration" -ForegroundColor Yellow
Write-Host "=====================================" -ForegroundColor Yellow
Write-Host ""
Write-Host "Enter your Blockfrost API details:" -ForegroundColor Cyan
$blockfrostId = Read-Host "Blockfrost Project ID"
$blockfrostNetwork = Read-Host "Network (testnet/mainnet) [default: testnet]"

if (-not $blockfrostNetwork) {
    $blockfrostNetwork = "testnet"
}

if ($blockfrostId) {
    Write-Host "✓ Blockfrost API configured" -ForegroundColor Green
} else {
    Write-Host "⚠ Blockfrost will remain in mock mode" -ForegroundColor Yellow
}

# Update backend/.env
Write-Host ""
Write-Host "Updating configuration files..." -ForegroundColor Yellow

if (Test-Path "backend\.env") {
    $backendEnv = Get-Content "backend\.env" -Raw
    
    # Update MongoDB URI
    if ($mongoUri) {
        $backendEnv = $backendEnv -replace "MONGODB_URI=.*", "MONGODB_URI=$mongoUri"
    }
    
    # Update Redis if cloud
    if ($redisChoice -eq "1" -and $redisHost) {
        $backendEnv = $backendEnv -replace "REDIS_HOST=.*", "REDIS_HOST=$redisHost"
        $backendEnv = $backendEnv -replace "REDIS_PORT=.*", "REDIS_PORT=$redisPort"
        if ($redisPassword) {
            # Add password line if not exists
            if ($backendEnv -notmatch "REDIS_PASSWORD") {
                $backendEnv = $backendEnv + "`nREDIS_PASSWORD=$redisPassword`n"
            } else {
                $backendEnv = $backendEnv -replace "REDIS_PASSWORD=.*", "REDIS_PASSWORD=$redisPassword"
            }
        }
    }
    
    # Update Blockfrost
    if ($blockfrostId) {
        $backendEnv = $backendEnv -replace "BLOCKFROST_PROJECT_ID=.*", "BLOCKFROST_PROJECT_ID=$blockfrostId"
        $backendEnv = $backendEnv -replace "BLOCKFROST_NETWORK=.*", "BLOCKFROST_NETWORK=$blockfrostNetwork"
    }
    
    $backendEnv | Out-File -FilePath "backend\.env" -Encoding utf8 -NoNewline
    Write-Host "✓ Updated backend/.env" -ForegroundColor Green
} else {
    Write-Host "✗ backend/.env not found. Run setup-env.ps1 first!" -ForegroundColor Red
}

# Update frontend/.env
if (Test-Path "frontend\.env") {
    $frontendEnv = Get-Content "frontend\.env" -Raw
    
    # Update Blockfrost
    if ($blockfrostId) {
        $frontendEnv = $frontendEnv -replace "VITE_BLOCKFROST_PROJECT_ID=.*", "VITE_BLOCKFROST_PROJECT_ID=$blockfrostId"
        $frontendEnv = $frontendEnv -replace "VITE_BLOCKFROST_NETWORK=.*", "VITE_BLOCKFROST_NETWORK=$blockfrostNetwork"
    }
    
    $frontendEnv | Out-File -FilePath "frontend\.env" -Encoding utf8 -NoNewline
    Write-Host "✓ Updated frontend/.env" -ForegroundColor Green
} else {
    Write-Host "✗ frontend/.env not found. Run setup-env.ps1 first!" -ForegroundColor Red
}

# Summary
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setup Summary" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "MongoDB:  $(if($mongoRunning){'✓ Configured'}else{'✗ Not Running - Install or use Atlas'})" -ForegroundColor $(if($mongoRunning){'Green'}else{'Yellow'})
Write-Host "Redis:    $(if($redisRunning){'✓ Configured'}else{'✗ Not Running - Install or use Cloud'})" -ForegroundColor $(if($redisRunning){'Green'}else{'Yellow'})
Write-Host "Blockfrost: $(if($blockfrostId){'✓ Configured'}else{'✗ Not Configured'})" -ForegroundColor $(if($blockfrostId){'Green'}else{'Yellow'})
Write-Host ""

if (-not $mongoRunning) {
    Write-Host "MongoDB Setup:" -ForegroundColor Cyan
    Write-Host "  Option 1 (Cloud): https://www.mongodb.com/cloud/atlas/register" -ForegroundColor White
    Write-Host "  Option 2 (Local): https://www.mongodb.com/try/download/community" -ForegroundColor White
    Write-Host ""
}

if (-not $redisRunning) {
    Write-Host "Redis Setup:" -ForegroundColor Cyan
    Write-Host "  Option 1 (Cloud): https://redis.com/try-free/" -ForegroundColor White
    Write-Host "  Option 2 (Local): https://github.com/microsoftarchive/redis/releases" -ForegroundColor White
    Write-Host ""
}

Write-Host "🚀 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Set up MongoDB (if not done)" -ForegroundColor White
Write-Host "   2. Set up Redis (if not done)" -ForegroundColor White
Write-Host "   3. Restart backend: cd backend; npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "✅ Configuration files updated!" -ForegroundColor Green
Write-Host ""


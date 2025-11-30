# CardaSkins - Production Setup Script
# This script helps you configure MongoDB, Redis, and Blockfrost for full functionality

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  CardaSkins - Exit Mock Mode Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Function to check if MongoDB is running
function Test-MongoDB {
    try {
        $result = mongosh --eval "db.version()" --quiet 2>$null
        if ($result -match "MongoDB") {
            return $true
        }
    } catch {
        return $false
    }
    return $false
}

# Function to check if Redis is running
function Test-Redis {
    try {
        $result = redis-cli ping 2>$null
        if ($result -eq "PONG") {
            return $true
        }
    } catch {
        # Try Docker
        try {
            $result = docker ps --filter "name=redis" --format "{{.Names}}" 2>$null
            if ($result -match "redis") {
                return $true
            }
        } catch {
            return $false
        }
    }
    return $false
}

# Check MongoDB
Write-Host "Checking MongoDB..." -ForegroundColor Yellow
if (Test-MongoDB) {
    Write-Host "✓ MongoDB is running!" -ForegroundColor Green
    $mongoRunning = $true
} else {
    Write-Host "✗ MongoDB is NOT running" -ForegroundColor Red
    Write-Host ""
    Write-Host "MongoDB Options:" -ForegroundColor Cyan
    Write-Host "  1. Install locally: https://www.mongodb.com/try/download/community" -ForegroundColor White
    Write-Host "  2. Use MongoDB Atlas (Cloud - Free): https://www.mongodb.com/cloud/atlas" -ForegroundColor White
    Write-Host "  3. Use Docker: docker run -d -p 27017:27017 mongo" -ForegroundColor White
    Write-Host ""
    $mongoUri = Read-Host "Enter MongoDB URI (or press Enter to skip)"
    if (-not $mongoUri) {
        $mongoUri = "mongodb://localhost:27017/cardaskins"
        $mongoRunning = $false
    } else {
        $mongoRunning = $true
    }
} else {
    $mongoUri = "mongodb://localhost:27017/cardaskins"
    $mongoRunning = $true
}

# Check Redis
Write-Host ""
Write-Host "Checking Redis..." -ForegroundColor Yellow
if (Test-Redis) {
    Write-Host "✓ Redis is running!" -ForegroundColor Green
    $redisRunning = $true
} else {
    Write-Host "✗ Redis is NOT running" -ForegroundColor Red
    Write-Host ""
    Write-Host "Redis Options:" -ForegroundColor Cyan
    Write-Host "  1. Use Docker (Easiest): docker run -d -p 6379:6379 redis" -ForegroundColor White
    Write-Host "  2. Install locally: https://redis.io/download" -ForegroundColor White
    Write-Host "  3. Use Redis Cloud (Free): https://redis.com/try-free/" -ForegroundColor White
    Write-Host ""
    $redisRunning = $false
}

# Blockfrost API
Write-Host ""
Write-Host "Blockfrost API Configuration" -ForegroundColor Yellow
Write-Host "Get free API key at: https://blockfrost.io/" -ForegroundColor Cyan
$blockfrostId = Read-Host "Enter Blockfrost Project ID (or press Enter to skip)"
if (-not $blockfrostId) {
    $blockfrostId = ""
    Write-Host "Blockfrost will remain in mock mode" -ForegroundColor Yellow
}

# Update backend/.env
Write-Host ""
Write-Host "Updating backend/.env..." -ForegroundColor Yellow

if (Test-Path "backend\.env") {
    $backendEnv = Get-Content "backend\.env" -Raw
    
    # Update MongoDB URI
    if ($mongoUri -ne "mongodb://localhost:27017/cardaskins") {
        $backendEnv = $backendEnv -replace "MONGODB_URI=.*", "MONGODB_URI=$mongoUri"
    }
    
    # Update Blockfrost
    if ($blockfrostId) {
        $backendEnv = $backendEnv -replace "BLOCKFROST_PROJECT_ID=.*", "BLOCKFROST_PROJECT_ID=$blockfrostId"
    }
    
    $backendEnv | Out-File -FilePath "backend\.env" -Encoding utf8 -NoNewline
    Write-Host "✓ Updated backend/.env" -ForegroundColor Green
} else {
    Write-Host "✗ backend/.env not found. Run setup-env.ps1 first!" -ForegroundColor Red
}

# Update frontend/.env
Write-Host "Updating frontend/.env..." -ForegroundColor Yellow

if (Test-Path "frontend\.env") {
    $frontendEnv = Get-Content "frontend\.env" -Raw
    
    # Update Blockfrost
    if ($blockfrostId) {
        $frontendEnv = $frontendEnv -replace "VITE_BLOCKFROST_PROJECT_ID=.*", "VITE_BLOCKFROST_PROJECT_ID=$blockfrostId"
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
Write-Host "MongoDB:  $(if($mongoRunning){'✓ Running'}else{'✗ Not Running'})" -ForegroundColor $(if($mongoRunning){'Green'}else{'Red'})
Write-Host "Redis:    $(if($redisRunning){'✓ Running'}else{'✗ Not Running'})" -ForegroundColor $(if($redisRunning){'Green'}else{'Red'})
Write-Host "Blockfrost: $(if($blockfrostId){'✓ Configured'}else{'✗ Not Configured'})" -ForegroundColor $(if($blockfrostId){'Green'}else{'Yellow'})
Write-Host ""

if (-not $mongoRunning -or -not $redisRunning) {
    Write-Host "⚠️  To enable full functionality:" -ForegroundColor Yellow
    if (-not $mongoRunning) {
        Write-Host "   - Install and start MongoDB" -ForegroundColor White
    }
    if (-not $redisRunning) {
        Write-Host "   - Install and start Redis (or use Docker)" -ForegroundColor White
    }
    Write-Host ""
    Write-Host "See EXIT_MOCK_MODE.md for detailed instructions" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "🚀 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Start MongoDB and Redis (if not running)" -ForegroundColor White
Write-Host "   2. Restart backend service: cd backend; npm run dev" -ForegroundColor White
Write-Host "   3. Verify connections in backend console" -ForegroundColor White
Write-Host ""
Write-Host "✅ Configuration files updated!" -ForegroundColor Green
Write-Host ""


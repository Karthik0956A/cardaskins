# CardaSkins - Automatic Environment Setup Script
# This script creates all necessary .env files for the project

Write-Host "Setting up CardaSkins environment files..." -ForegroundColor Cyan
Write-Host ""

# Generate JWT Secret
Write-Host "Generating JWT secret..." -ForegroundColor Yellow
try {
    $jwtSecret = node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
    if ($null -eq $jwtSecret -or $jwtSecret -eq "") {
        throw "Failed to generate"
    }
} catch {
    $jwtSecret = "change_this_to_random_string_$(Get-Random -Minimum 1000 -Maximum 9999)"
    Write-Host "Using placeholder JWT secret" -ForegroundColor Yellow
}

# Backend .env
Write-Host "Creating backend/.env..." -ForegroundColor Yellow
$backendContent = "# Server Configuration`nPORT=3001`nNODE_ENV=development`n`n# Frontend URL (for CORS)`nFRONTEND_URL=http://localhost:5173`n`n# Mock Steam Service URL`nMOCK_STEAM_URL=http://localhost:3002`n`n# MongoDB Database`n# Default: mongodb://localhost:27017/cardaskins`n# For MongoDB Atlas (cloud): mongodb+srv://username:password@cluster.mongodb.net/cardaskins`nMONGODB_URI=mongodb://localhost:27017/cardaskins`n`n# Redis Configuration (for job queues)`nREDIS_HOST=localhost`nREDIS_PORT=6379`n`n# Blockfrost API (Cardano Blockchain)`n# Get free API key at: https://blockfrost.io/`n# For now, leave empty to use mock mode`nBLOCKFROST_PROJECT_ID=`nBLOCKFROST_NETWORK=testnet`n`n# JWT Secret (auto-generated)`nJWT_SECRET=$jwtSecret`n"
$backendContent | Out-File -FilePath "backend\.env" -Encoding utf8
Write-Host "Created backend/.env" -ForegroundColor Green

# Mock Steam .env
Write-Host "Creating mock-steam/.env..." -ForegroundColor Yellow
$mockSteamContent = "# Mock Steam Service Configuration`nPORT=3002`nFRONTEND_URL=http://localhost:5173`n"
$mockSteamContent | Out-File -FilePath "mock-steam\.env" -Encoding utf8
Write-Host "Created mock-steam/.env" -ForegroundColor Green

# Frontend .env
Write-Host "Creating frontend/.env..." -ForegroundColor Yellow
$frontendContent = "# API Configuration`nVITE_API_URL=http://localhost:3001/api`nVITE_MOCK_STEAM_URL=http://localhost:3002`n`n# Blockfrost API (Cardano Blockchain)`n# Get free API key at: https://blockfrost.io/`n# For now, leave empty to use mock mode`nVITE_BLOCKFROST_PROJECT_ID=`nVITE_BLOCKFROST_NETWORK=testnet`n"
$frontendContent | Out-File -FilePath "frontend\.env" -Encoding utf8
Write-Host "Created frontend/.env" -ForegroundColor Green

Write-Host ""
Write-Host "All environment files created successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "   1. (Optional) Install MongoDB for database features" -ForegroundColor White
Write-Host "   2. (Optional) Install Redis for job queue features" -ForegroundColor White
Write-Host "   3. (Optional) Get Blockfrost API key at https://blockfrost.io/" -ForegroundColor White
Write-Host "   4. Update .env files with your credentials if needed" -ForegroundColor White
Write-Host ""
Write-Host "You can now start the services:" -ForegroundColor Cyan
Write-Host "   cd backend; npm run dev" -ForegroundColor White
Write-Host "   cd mock-steam; npm run dev" -ForegroundColor White
Write-Host "   cd frontend; npm run dev" -ForegroundColor White
Write-Host ""

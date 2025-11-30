# Configure Blockfrost API Key

Write-Host "Blockfrost API Configuration" -ForegroundColor Cyan
Write-Host "============================" -ForegroundColor Cyan
Write-Host ""

if ($args.Count -eq 0) {
    $blockfrostId = Read-Host "Enter your Blockfrost Project ID"
    $blockfrostNetwork = Read-Host "Enter network (testnet/mainnet) [default: testnet]"
} else {
    $blockfrostId = $args[0]
    $blockfrostNetwork = $args[1]
    if (-not $blockfrostNetwork) {
        $blockfrostNetwork = "testnet"
    }
}

if (-not $blockfrostNetwork) {
    $blockfrostNetwork = "testnet"
}

if (-not $blockfrostId) {
    Write-Host "❌ Blockfrost Project ID is required!" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Configuring Blockfrost API..." -ForegroundColor Yellow

# Update backend/.env
if (Test-Path "backend\.env") {
    $backendEnv = Get-Content "backend\.env" -Raw
    
    # Update or add Blockfrost Project ID
    if ($backendEnv -match "BLOCKFROST_PROJECT_ID=") {
        $backendEnv = $backendEnv -replace "BLOCKFROST_PROJECT_ID=.*", "BLOCKFROST_PROJECT_ID=$blockfrostId"
    } else {
        $backendEnv = $backendEnv + "`nBLOCKFROST_PROJECT_ID=$blockfrostId`n"
    }
    
    # Update or add Blockfrost Network
    if ($backendEnv -match "BLOCKFROST_NETWORK=") {
        $backendEnv = $backendEnv -replace "BLOCKFROST_NETWORK=.*", "BLOCKFROST_NETWORK=$blockfrostNetwork"
    } else {
        $backendEnv = $backendEnv + "`nBLOCKFROST_NETWORK=$blockfrostNetwork`n"
    }
    
    $backendEnv | Out-File -FilePath "backend\.env" -Encoding utf8 -NoNewline
    Write-Host "✅ Updated backend/.env" -ForegroundColor Green
} else {
    Write-Host "❌ backend/.env not found!" -ForegroundColor Red
}

# Update frontend/.env
if (Test-Path "frontend\.env") {
    $frontendEnv = Get-Content "frontend\.env" -Raw
    
    # Update or add Blockfrost Project ID
    if ($frontendEnv -match "VITE_BLOCKFROST_PROJECT_ID=") {
        $frontendEnv = $frontendEnv -replace "VITE_BLOCKFROST_PROJECT_ID=.*", "VITE_BLOCKFROST_PROJECT_ID=$blockfrostId"
    } else {
        $frontendEnv = $frontendEnv + "`nVITE_BLOCKFROST_PROJECT_ID=$blockfrostId`n"
    }
    
    # Update or add Blockfrost Network
    if ($frontendEnv -match "VITE_BLOCKFROST_NETWORK=") {
        $frontendEnv = $frontendEnv -replace "VITE_BLOCKFROST_NETWORK=.*", "VITE_BLOCKFROST_NETWORK=$blockfrostNetwork"
    } else {
        $frontendEnv = $frontendEnv + "`nVITE_BLOCKFROST_NETWORK=$blockfrostNetwork`n"
    }
    
    $frontendEnv | Out-File -FilePath "frontend\.env" -Encoding utf8 -NoNewline
    Write-Host "✅ Updated frontend/.env" -ForegroundColor Green
} else {
    Write-Host "❌ frontend/.env not found!" -ForegroundColor Red
}

Write-Host ""
Write-Host "✅ Blockfrost API configured successfully!" -ForegroundColor Green
Write-Host "   Project ID: $blockfrostId" -ForegroundColor White
Write-Host "   Network: $blockfrostNetwork" -ForegroundColor White
Write-Host ""
Write-Host "🚀 Restart backend service to apply changes" -ForegroundColor Cyan
Write-Host ""


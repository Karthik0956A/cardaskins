# PowerShell script to kill process on port 3001
$port = 3001
$process = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue

if ($process) {
    $pid = $process.OwningProcess
    Write-Host "Killing process $pid on port $port..." -ForegroundColor Yellow
    Stop-Process -Id $pid -Force
    Write-Host "✅ Process killed successfully!" -ForegroundColor Green
} else {
    Write-Host "No process found on port $port" -ForegroundColor Cyan
}


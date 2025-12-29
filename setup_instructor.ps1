$headers = @{ "Content-Type" = "application/json" }
$body = @{
    name     = "New Instructor"
    username = "newinstructor"
    email    = "newinstructor@lms.com"
    password = "password123"
} | ConvertTo-Json

try {
    Write-Host "Registering user..."
    $response = Invoke-RestMethod -Uri "http://localhost:8080/api/auth/signup" -Method Post -Headers $headers -Body $body
    Write-Host "Registration response: $response"
}
catch {
    Write-Error "Registration failed: $_"
}

try {
    Write-Host "Promoting user..."
    $promoteResponse = Invoke-RestMethod -Uri "http://localhost:8080/api/auth/promote/newinstructor" -Method Post
    Write-Host "Promotion response: $promoteResponse"
}
catch {
    Write-Error "Promotion failed: $_"
}

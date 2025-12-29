$token = (Invoke-RestMethod -Uri 'http://localhost:8080/api/auth/signin' -Method POST -Body (ConvertTo-Json @{usernameOrEmail='student1'; password='password'}) -ContentType 'application/json').accessToken
$headers = @{Authorization = "Bearer $token"}
$response = Invoke-RestMethod -Uri 'http://localhost:8080/api/submissions/my' -Method GET -Headers $headers
$response | ConvertTo-Json -Depth 5

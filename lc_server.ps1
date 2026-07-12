# ── Lc Server: cửa sổ bật/tắt web server cho game Lày cỏ ──
# Chạy bằng PowerShell + WinForms (Windows có sẵn, không cần cài Python).
# Server phục vụ bản build lay-co\dist qua Node (npx vite preview).

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$root    = Split-Path -Parent $MyInvocation.MyCommand.Path
$gameDir = Join-Path $root 'lay-co'
$port    = 8686   # cổng riêng cho Lày cỏ (5000 đã bị FSTEP dùng)
$script:proc = $null

function Get-LanIP {
  try {
    $ips = [System.Net.Dns]::GetHostAddresses([System.Net.Dns]::GetHostName()) |
      Where-Object { $_.AddressFamily -eq 'InterNetwork' } |
      ForEach-Object { $_.ToString() } |
      Where-Object { $_ -ne '127.0.0.1' -and $_ -notlike '169.254.*' }
    if ($ips) { return @($ips)[0] }
  } catch {}
  return '127.0.0.1'
}

# ── Cửa sổ ─────────────────────────────────────────
$form = New-Object System.Windows.Forms.Form
$form.Text            = 'Lc Server'
$form.ClientSize      = New-Object System.Drawing.Size(340, 358)
$form.BackColor       = [System.Drawing.ColorTranslator]::FromHtml('#eaf7fd')
$form.FormBorderStyle = 'FixedSingle'
$form.MaximizeBox     = $false
$form.StartPosition   = 'CenterScreen'

# Logo
$logo = New-Object System.Windows.Forms.Label
$logo.Text      = 'Lc'
$logo.Font      = New-Object System.Drawing.Font('Segoe UI', 22, [System.Drawing.FontStyle]::Bold)
$logo.ForeColor = [System.Drawing.ColorTranslator]::FromHtml('#1976d2')
$logo.AutoSize  = $false
$logo.TextAlign = 'MiddleCenter'
$logo.SetBounds(0, 12, 340, 42)
$form.Controls.Add($logo)

# Trạng thái
$status = New-Object System.Windows.Forms.Label
$status.Font      = New-Object System.Drawing.Font('Segoe UI', 10.5)
$status.AutoSize  = $false
$status.TextAlign = 'MiddleCenter'
$status.SetBounds(0, 56, 340, 24)
$form.Controls.Add($status)

function New-Btn($text, $color, $y) {
  $b = New-Object System.Windows.Forms.Button
  $b.Text      = $text
  $b.Font      = New-Object System.Drawing.Font('Segoe UI', 11.5, [System.Drawing.FontStyle]::Bold)
  $b.BackColor = [System.Drawing.ColorTranslator]::FromHtml($color)
  $b.ForeColor = 'White'
  $b.FlatStyle = 'Flat'
  $b.FlatAppearance.BorderSize = 0
  $b.SetBounds(30, $y, 280, 46)
  $form.Controls.Add($b)
  return $b
}
$btnOn    = New-Btn '►  Bật server'   '#2e9e44' 90
$btnReset = New-Btn '⟳  Reset server' '#f5a623' 144
$btnOff   = New-Btn '■  Tắt server'   '#d64541' 198

# Link local
$localUrl = "http://127.0.0.1:$port"
$link = New-Object System.Windows.Forms.LinkLabel
$link.Text      = $localUrl
$link.Font      = New-Object System.Drawing.Font('Segoe UI', 10)
$link.AutoSize  = $false
$link.TextAlign = 'MiddleCenter'
$link.SetBounds(0, 262, 340, 22)
$link.Add_LinkClicked({ Start-Process $localUrl })
$form.Controls.Add($link)

# Link cùng wifi
$lanUrl = "http://$(Get-LanIP):$port"
$wifi = New-Object System.Windows.Forms.LinkLabel
$wifi.Text      = "Cùng wifi vào: $lanUrl"
$wifi.Font      = New-Object System.Drawing.Font('Segoe UI', 10, [System.Drawing.FontStyle]::Bold)
$wifi.LinkColor = [System.Drawing.ColorTranslator]::FromHtml('#1e7d34')
$wifi.AutoSize  = $false
$wifi.TextAlign = 'MiddleCenter'
$wifi.SetBounds(0, 290, 340, 22)
$wifi.Add_LinkClicked({ Start-Process $lanUrl })
$form.Controls.Add($wifi)

# Ghi chú nhỏ
$note = New-Object System.Windows.Forms.Label
$note.Text      = 'Server chạy bằng Node — đóng cửa sổ là tắt server'
$note.Font      = New-Object System.Drawing.Font('Segoe UI', 8)
$note.ForeColor = 'Gray'
$note.AutoSize  = $false
$note.TextAlign = 'MiddleCenter'
$note.SetBounds(0, 322, 340, 18)
$form.Controls.Add($note)

# ── Điều khiển server ──────────────────────────────
function Set-TrangThai($chay) {
  if ($chay) {
    $status.Text      = '●  Server đang chạy'
    $status.ForeColor = [System.Drawing.ColorTranslator]::FromHtml('#1e7d34')
  } else {
    $status.Text      = '○  Server đã tắt'
    $status.ForeColor = 'Gray'
  }
}

function Start-LcServer {
  if ($script:proc -and -not $script:proc.HasExited) { return }
  if (-not (Test-Path (Join-Path $gameDir 'dist\index.html'))) {
    $status.Text      = '⚠  Chưa build — hãy chạy chay-game.bat'
    $status.ForeColor = [System.Drawing.ColorTranslator]::FromHtml('#d64541')
    return
  }
  $serverDir = Join-Path $root 'server'
  if (Test-Path (Join-Path $serverDir 'node_modules')) {
    # Server Node đầy đủ: game + chơi online qua mã phòng
    $script:proc = Start-Process cmd.exe `
      -ArgumentList "/c set PORT=$port&& node index.js" `
      -WorkingDirectory $serverDir -WindowStyle Hidden -PassThru
  } else {
    # Chưa cài server online: chỉ phục vụ game tĩnh
    $script:proc = Start-Process cmd.exe `
      -ArgumentList "/c npx vite preview --port $port --strictPort --host" `
      -WorkingDirectory $gameDir -WindowStyle Hidden -PassThru
  }
  Set-TrangThai $true
}

function Stop-LcServer {
  if ($script:proc -and -not $script:proc.HasExited) {
    & taskkill /T /F /PID $script:proc.Id 2>$null | Out-Null
  }
  $script:proc = $null
  Set-TrangThai $false
}

$btnOn.Add_Click({ Start-LcServer })
$btnOff.Add_Click({ Stop-LcServer })
$btnReset.Add_Click({ Stop-LcServer; Start-Sleep -Milliseconds 400; Start-LcServer })
$form.Add_FormClosing({ Stop-LcServer })

Set-TrangThai $false
Start-LcServer   # tự bật khi mở cửa sổ
[void]$form.ShowDialog()

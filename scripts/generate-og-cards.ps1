Add-Type -AssemblyName System.Drawing

$ogDir = Join-Path (Get-Location) "public\images\insights\og"
New-Item -ItemType Directory -Force -Path $ogDir | Out-Null

$cards = @(
  @{ file = "erp-software-integrated-business-dashboard.jpg"; cat = "BUSINESS SYSTEMS & ERP"; title = "What Is ERP Software and How Can It Transform Your Business?"; accent = "#2563EB" },
  @{ file = "custom-erp-vs-ready-made-erp-comparison.jpg"; cat = "BUSINESS SYSTEMS & ERP"; title = "Custom ERP vs Ready-Made ERP: Which Is Right for Your Business?"; accent = "#2563EB" },
  @{ file = "signs-business-needs-management-system.jpg"; cat = "BUSINESS SYSTEMS & ERP"; title = "7 Signs Your Business Needs a Business Management System"; accent = "#2563EB" },
  @{ file = "business-processes-to-automate-workflow.jpg"; cat = "BUSINESS AUTOMATION"; title = "10 Business Processes Every Growing Business Should Automate"; accent = "#059669" },
  @{ file = "hr-payroll-automation-dashboard.jpg"; cat = "BUSINESS AUTOMATION"; title = "How to Automate HR and Payroll Operations in Your Organisation"; accent = "#059669" },
  @{ file = "workflow-automation-approval-stages.jpg"; cat = "BUSINESS AUTOMATION"; title = "How Workflow Automation Improves Business Productivity"; accent = "#059669" },
  @{ file = "digital-inventory-management-dashboard.jpg"; cat = "INVENTORY, SALES & CRM"; title = "Why Every Growing Business Needs Digital Inventory Management"; accent = "#0284C7" },
  @{ file = "customer-relationship-management-pipeline.jpg"; cat = "INVENTORY, SALES & CRM"; title = "How to Build an Effective Customer Relationship Management System"; accent = "#0284C7" },
  @{ file = "real-time-business-reporting-analytics.jpg"; cat = "INVENTORY, SALES & CRM"; title = "The Importance of Real-Time Business Reporting and Analytics"; accent = "#0284C7" },
  @{ file = "scalable-business-system-architecture.jpg"; cat = "SOFTWARE ARCHITECTURE"; title = "Designing Scalable Business Management Systems"; accent = "#4F46E5" },
  @{ file = "multi-tenant-saas-architecture.jpg"; cat = "SOFTWARE ARCHITECTURE"; title = "Understanding Multi-Tenant SaaS Architecture"; accent = "#4F46E5" },
  @{ file = "choosing-database-enterprise-applications.jpg"; cat = "SOFTWARE ARCHITECTURE"; title = "Choosing the Right Database for Enterprise Applications"; accent = "#4F46E5" },
  @{ file = "building-rest-apis-with-laravel.jpg"; cat = "TECHNICAL TUTORIALS"; title = "Building REST APIs with Laravel: A Practical Developer Guide"; accent = "#0D9488" },
  @{ file = "building-business-applications-with-django.jpg"; cat = "TECHNICAL TUTORIALS"; title = "Building Business Applications with Django: A Practical Guide"; accent = "#0D9488" },
  @{ file = "elixir-phoenix-scalable-backend-systems.jpg"; cat = "TECHNICAL TUTORIALS"; title = "Using Elixir and Phoenix for Scalable Backend Systems"; accent = "#0D9488" }
)

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]86)

foreach ($card in $cards) {
  $bmp = New-Object System.Drawing.Bitmap(1200, 630)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

  $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.Rectangle(0, 0, 1200, 630)),
    [System.Drawing.ColorTranslator]::FromHtml("#0B1528"),
    [System.Drawing.ColorTranslator]::FromHtml("#132340"),
    35.0
  )
  $g.FillRectangle($bgBrush, 0, 0, 1200, 630)

  $gridPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(18, 148, 163, 184), 1)
  for ($x = 0; $x -lt 1200; $x += 40) { $g.DrawLine($gridPen, $x, 0, $x, 630) }
  for ($y = 0; $y -lt 630; $y += 40) { $g.DrawLine($gridPen, 0, $y, 1200, $y) }

  $accentColor = [System.Drawing.ColorTranslator]::FromHtml($card.accent)
  $accentBrush = New-Object System.Drawing.SolidBrush($accentColor)
  $g.FillRectangle($accentBrush, 0, 0, 1200, 8)

  # Brand mark
  $g.FillRectangle($accentBrush, 72, 68, 44, 44)
  $fontMark = New-Object System.Drawing.Font("Segoe UI", 16, [System.Drawing.FontStyle]::Bold)
  $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  $mutedBrush = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#94A3B8"))
  $g.DrawString("JM", $fontMark, $whiteBrush, 77, 76)

  $fontPub = New-Object System.Drawing.Font("Segoe UI", 16, [System.Drawing.FontStyle]::Bold)
  $fontDomain = New-Object System.Drawing.Font("Consolas", 12, [System.Drawing.FontStyle]::Regular)
  $g.DrawString("Engineering Insights", $fontPub, $whiteBrush, 132, 68)
  $g.DrawString("johnmfula.com/insights/", $fontDomain, $mutedBrush, 132, 95)

  # Category label
  $fontCat = New-Object System.Drawing.Font("Consolas", 13, [System.Drawing.FontStyle]::Bold)
  $g.DrawString($card.cat, $fontCat, $accentBrush, 72, 162)

  # Title wrapped cleanly
  $fontTitle = New-Object System.Drawing.Font("Segoe UI", 38, [System.Drawing.FontStyle]::Bold)
  $titleRect = New-Object System.Drawing.RectangleF(70, 205, 1040, 250)
  $g.DrawString($card.title, $fontTitle, $whiteBrush, $titleRect)

  # Bottom divider & author line
  $divPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(55, 148, 163, 184), 1)
  $g.DrawLine($divPen, 72, 510, 1128, 510)

  $fontAuthor = New-Object System.Drawing.Font("Segoe UI", 16, [System.Drawing.FontStyle]::Bold)
  $fontRole = New-Object System.Drawing.Font("Segoe UI", 14, [System.Drawing.FontStyle]::Regular)
  $g.DrawString("By John Mfula", $fontAuthor, $whiteBrush, 72, 535)
  $g.DrawString("Software Engineer & Technology Consultant  |  Custom Business Software & Automation", $fontRole, $mutedBrush, 230, 538)

  $outPath = Join-Path $ogDir $card.file
  $bmp.Save($outPath, $jpegCodec, $encParams)

  $g.Dispose()
  $bmp.Dispose()
  $bgBrush.Dispose()
  $gridPen.Dispose()
  $accentBrush.Dispose()
  $whiteBrush.Dispose()
  $mutedBrush.Dispose()
  $fontMark.Dispose()
  $fontPub.Dispose()
  $fontDomain.Dispose()
  $fontCat.Dispose()
  $fontTitle.Dispose()
  $divPen.Dispose()
  $fontAuthor.Dispose()
  $fontRole.Dispose()
}

Write-Output "Generated $($cards.Count) raster 1200x630 OG JPEG cards in $ogDir"

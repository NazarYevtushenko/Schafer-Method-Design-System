$ErrorActionPreference = 'Stop'

$sourceDir = Join-Path $PSScriptRoot '..\kajabi realization\schafer_method_15_module_codes'
$targetDir = Join-Path $PSScriptRoot '..\kajabi realization\schafer_method_20_module_codes'
$templatePath = Join-Path $sourceDir 'module-01-introduction.html'

$modules = @(
  @{ Slug='welcome-to-schafer-method'; Title='Welcome to Schafer Method'; Lead='Welcome to'; Accent='Schafer Method'; Description='Get an overview of the Schafer Method and set the foundation for your journey from beginner to upper intermediate.'; Bullets=@(@('A clear learning roadmap','See how the full method is structured and how each stage builds on the last.'),@('The principles behind the method','Understand the technical and tactical ideas that connect every module.'),@('A strong starting foundation','Set the habits and priorities that guide your progress from beginner to upper intermediate.')) },
  @{ Slug='how-to-prepare-for-a-game'; Title='How to Prepare for a Game'; Lead='Prepare to'; Accent='Compete'; Description='Learn how to warm up, focus, and get on court ready to compete - physically and mentally - so you start every match sharp instead of scrambling through the first few points.'; Bullets=@(@('A match-ready warm-up','Prepare your body efficiently before you step onto the court.'),@('A focused pre-game routine','Build the mental clarity needed to compete from the opening point.'),@('A sharper start','Avoid the slow openings that force you to chase the match.')) },
  @{ Slug='grip-the-foundation-of-every-shot'; Title='Grip: The Foundation of Every Shot'; Lead='Build Every Shot on'; Accent='The Right Grip'; Description='Master the grip that every other shot in this course builds on. Get it wrong here, and every technique after it gets harder than it needs to be.'; Bullets=@(@('The correct foundational grip','Learn the hand position used throughout the Schafer Method.'),@('Cleaner technique from the start','Make every later shot easier to learn and repeat.'),@('Common grip errors corrected','Remove the small mistakes that limit control and consistency.')) },
  @{ Slug='flat-forehand'; Title='Flat Forehand: The Shot That Starts Everything'; Lead='Build Your'; Accent='Flat Forehand'; Description='Build a reliable flat forehand - the shot most rallies start with. Covers the technique, the common mistakes that break it under pressure, and drills to make it consistent.'; Bullets=@(@('Reliable forehand technique','Build a simple motion you can reproduce throughout a rally.'),@('Pressure-proof fundamentals','Correct the mistakes that cause the shot to break down in matches.'),@('Consistency-building drills','Turn the technique into a dependable game-day shot.')) },
  @{ Slug='flat-backhand'; Title='Flat Backhand: Bring Calm Into the Game'; Lead='Trust Your'; Accent='Flat Backhand'; Description='Turn your backhand from a shot you avoid into one you trust. Learn the technique, the mistakes that cause hesitation, and how to stay calm when the ball comes to your weaker side.'; Bullets=@(@('A dependable backhand motion','Learn a compact technique that holds up under pressure.'),@('The causes of hesitation','Correct the habits that make the weaker side feel uncertain.'),@('Calm on difficult balls','Respond with control instead of avoiding the backhand.')) },
  @{ Slug='serve-and-return'; Title='Serve & Return: Start Every Point Strong'; Lead='Start Every Point'; Accent='Strong'; Description='Win more points before the rally even begins. Covers serve technique, return positioning, and the tactical decisions that set up the rest of the point.'; Bullets=@(@('Effective serve technique','Start the point with control, accuracy, and a clear purpose.'),@('Smart return positioning','Give yourself the best chance to neutralise the serve.'),@('First-shot tactics','Make decisions that set up the rally before it develops.')) },
  @{ Slug='lob'; Title='Lob: Turn Defence into Attack'; Lead='Turn Defence into'; Accent='Attack'; Description='Use the lob to escape pressure and flip the point back in your favor. Learn when to play it, common timing mistakes, and how to turn defence into your next attack.'; Bullets=@(@('A controlled defensive lob','Create time and space when opponents apply pressure.'),@('Better timing and selection','Recognise when the lob is on and avoid common errors.'),@('A path back to attack','Use height and depth to recover and take the net.')) },
  @{ Slug='volley'; Title='Volley: Own the Net'; Lead='Own'; Accent='The Net'; Description="Take control at the net with a volley that's fast, precise, and hard to pass. Covers technique, positioning, and the mistakes that get players beaten at close range."; Bullets=@(@('Fast, precise volley technique','Keep the action compact and direct at close range.'),@('Stronger net positioning','Close the right spaces and make passing shots harder.'),@('Common net mistakes corrected','Avoid the habits that leave you exposed near the net.')) },
  @{ Slug='backwall'; Title='Backwall: Make the Glass Your Ally'; Lead='Make the Glass'; Accent='Your Ally'; Description='Stop fearing the back glass and start using it. Learn how to read the rebound, the technique behind it, and the drills that make the wall work for you, not against you.'; Bullets=@(@('Read the rebound','Judge the ball after the glass with more time and confidence.'),@('Backwall technique','Build the footwork and contact needed for a controlled reply.'),@('Wall-specific drills','Make back-glass defence a reliable part of your game.')) },
  @{ Slug='sidewall'; Title='Sidewall: The Defence Resource Nobody Speaks About'; Lead='Unlock the'; Accent='Sidewall'; Description='Discover the sidewall as a real defensive tool - one most players never learn to use. Covers technique, positioning, and the tactical reads that turn defence into a real option.'; Bullets=@(@('Sidewall technique','Handle awkward rebounds with a clear, repeatable action.'),@('Correct defensive positioning','Move into the space that gives you time to play the ball.'),@('Tactical wall reads','Recognise when the sidewall is your best defensive option.')) },
  @{ Slug='bandeja'; Title='Bandeja: Stay in the Point'; Lead='Stay in the Point with'; Accent='The Bandeja'; Description='Learn the shot that keeps you alive at the net without giving up your position. Covers technique, common timing mistakes, and when to use it instead of forcing a smash.'; Bullets=@(@('Reliable bandeja technique','Control the overhead without sacrificing your net position.'),@('Better overhead timing','Correct the mistakes that lead to rushed or weak contact.'),@('Smarter shot selection','Know when control is more valuable than forcing a smash.')) },
  @{ Slug='flat-smash'; Title='Flat Smash: Finish the Rally'; Lead='Finish with the'; Accent='Flat Smash'; Description="Learn to close out points with a smash that actually lands in. Covers technique, positioning, and the decision-making that tells you when it's really time to go for it."; Bullets=@(@('A controlled finishing technique','Generate power while keeping the ball inside the court.'),@('Stronger smash positioning','Get behind the ball and create the right contact point.'),@('The right moment to finish','Recognise when the smash is on and when to stay patient.')) },
  @{ Slug='drop-shot'; Title='Drop-shot: Your Secret Weapon'; Lead='Add a'; Accent='Secret Weapon'; Description='Add a shot that catches opponents off guard and resets the point on your terms. Covers technique, disguise, and the tactical moments where it works best.'; Bullets=@(@('Soft, controlled technique','Take pace off the ball without losing precision.'),@('Effective disguise','Hide your intention until the last possible moment.'),@('Smart tactical timing','Use the drop-shot when it creates maximum disruption.')) },
  @{ Slug='attack-positioning-and-tactics'; Title='Attack: Positioning & Tactics'; Lead='Build and Finish'; Accent='The Attack'; Description='Learn how to build and close out points as a team - positioning, timing, and the tactical decisions that turn pressure into a won point.'; Bullets=@(@('Coordinated team positioning','Move together and protect the spaces that matter.'),@('Better attacking timing','Know when to build pressure and when to accelerate.'),@('Point-winning decisions','Turn a strong position into a controlled finish.')) },
  @{ Slug='vibora'; Title="Vibora: The Shot Your Opponent Can't Read"; Lead='Make Your Attack'; Accent='Unreadable'; Description='Master the vibora - a shot that looks like one thing and lands like another. Covers technique, disguise, and the common mistakes that give it away too early.'; Bullets=@(@('The complete vibora technique','Create spin, shape, and direction from a stable overhead action.'),@('Late disguise','Keep opponents guessing until the ball leaves your racket.'),@('Predictable habits removed','Correct the cues that reveal the shot too early.')) },
  @{ Slug='kick-smash'; Title='Kick Smash: Send It Out of Reach'; Lead='Send It'; Accent='Out of Reach'; Description="Learn the kick smash to send the ball somewhere your opponent simply can't reach. Covers technique, timing, and when it beats a flat smash."; Bullets=@(@('Kick-smash technique','Create the spin and rebound that carries the ball away.'),@('Clean contact and timing','Meet the ball at the point that produces the strongest kick.'),@('Smarter smash selection','Know when the kick smash offers more than a flat finish.')) },
  @{ Slug='bajada'; Title='Bajada: Attack Before They Recover'; Lead='Attack Before'; Accent='They Recover'; Description="Learn to attack the moment your opponent's ball drops short - before they've had time to reset. Covers technique, timing, and the read that tells you it's on."; Bullets=@(@('Attacking bajada technique','Turn a ball off the glass into controlled pressure.'),@('Early preparation and timing','Move and set before opponents can recover their positions.'),@('The attacking read','Recognise the short ball that gives you permission to go.')) },
  @{ Slug='rulo-and-gancho'; Title='Rulo & Gancho: Two in One'; Lead='Master'; Accent='Rulo & Gancho'; Description='Two advanced overhead shots that deceive and finish points from different angles. Covers technique, when to use each one, and the mistakes that make them predictable.'; Bullets=@(@('Two advanced overhead tools','Learn the distinct technique behind both rulo and gancho.'),@('The right shot for each angle','Choose the option that fits the ball and court position.'),@('Deception without giveaways','Remove the habits that make either shot predictable.')) },
  @{ Slug='chiquita'; Title='Chiquita: The Shot that Creates Opportunities'; Lead='Create More with the'; Accent='Chiquita'; Description='Learn the chiquita - a soft, precise shot that opens up the point instead of ending it. Covers technique, placement, and how to use it to force a weak reply.'; Bullets=@(@('Soft, precise technique','Control pace and height to place the ball at the feet.'),@('Purposeful placement','Target spaces that make the next reply difficult.'),@('Opportunity creation','Use the chiquita to draw a weak ball and move forward.')) },
  @{ Slug='six-zones-system'; Title='6 Zones System'; Lead='Read the Court in'; Accent='6 Zones'; Description='Learn to read the court in six zones instead of guessing where to be. This module ties positioning, shot selection, and tactics together into one system you can use in every match.'; Bullets=@(@('A six-zone court map','Replace guesswork with a clear framework for every position.'),@('Shot selection by zone','Connect your location to the highest-percentage option.'),@('One complete tactical system','Bring positioning, decisions, and team movement together.')) }
)

$packages = @(
  @{ Slug='starter'; Title='Schafer Method: Starter'; Lead='Start with'; Accent='Strong Foundations'; Description='Build the essential skills every padel player needs with seven foundation modules covering preparation, grip, groundstrokes, serve and return, and the lob.'; Bullets=@(@('7 foundation modules','Follow the complete Starter path from match preparation through the lob.'),@('Core stroke foundations','Build your grip, flat forehand, and flat backhand with clear, repeatable technique.'),@('Start every point stronger','Improve your serve, return, and defensive transition into attack.'),@('6 months of full access','Open every Starter module immediately in your Kajabi library.')) },
  @{ Slug='classic'; Title='Schafer Method: Classic'; Lead='Take Control with'; Accent='The Classic Plan'; Description='Develop a complete all-court game with all seven Starter modules plus the net, wall, overhead, finishing, and attacking skills that turn solid foundations into confident match play.'; Bullets=@(@('Everything in Starter','Keep all seven foundation modules as part of your progression.'),@('7 additional Classic modules','Add volley, backwall, sidewall, bandeja, flat smash, drop-shot, and attack tactics.'),@('14 modules in total','Build a connected game from the back of the court to the net.'),@('6 months of full access','Open every Classic module immediately in your Kajabi library.')) },
  @{ Slug='elite'; Title='Schafer Method: Elite'; Lead='Master the Complete'; Accent='Schafer Method'; Description='Unlock the full twenty-module system, combining every Starter and Classic lesson with advanced overheads, attacking weapons, and the 6 Zones System for complete tactical control.'; Bullets=@(@('Everything in Starter and Classic','Build on all fourteen foundation and all-court modules.'),@('6 advanced Elite modules','Add vibora, kick smash, bajada, rulo and gancho, chiquita, and the 6 Zones System.'),@('20 modules in total','Connect technique, positioning, shot selection, and tactics in one complete method.'),@('12 months of full access','Open the complete Elite programme immediately in your Kajabi library.')) }
)

function HtmlEncode([string]$value) {
  return [System.Net.WebUtility]::HtmlEncode($value).Replace('&#39;', "'")
}

function BuildFeatures($module) {
  $items = @($module.Bullets) + ,@('1 year of instant access','Open the module immediately in your Kajabi library and revisit it whenever you need.')
  return ($items | ForEach-Object {
@"
      <li class="sm-co-feat">
        <span class="sm-co-feat-icon">
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
            <path d="M1 4l2.5 2.5L9 1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <div>
          <strong>$(HtmlEncode $_[0])</strong>
          <span>$(HtmlEncode $_[1])</span>
        </div>
      </li>
"@
  }) -join ""
}

$template = Get-Content -LiteralPath $templatePath -Raw -Encoding UTF8

# Remove the three requested sections and all code used only by them.
$template = [regex]::Replace($template, '(?s)\.sm-co-coach \{.*?\.sm-co-coach-name \{[^}]*\}\s*', '')
$template = [regex]::Replace($template, '(?s)\.sm-co-guarantee \{.*?\.sm-co-guarantee-sub \{[^}]*\}\s*', '')
$template = [regex]::Replace($template, '(?s)\.sm-co-faq \{.*?\.sm-co-faq-item\.open \.sm-co-faq-answer \{.*?\}\s*', '')
$template = [regex]::Replace($template, '(?s)\s*<hr class="sm-co-div">\s*<div class="sm-co-coach">.*?</div>\s*</div>\s*<div class="sm-co-guarantee">.*?</div>\s*</div>\s*</div>', '')
$template = [regex]::Replace($template, '(?s)\s*<hr class="sm-co-div">\s*<div>\s*<div class="sm-co-section-lbl">Frequently asked</div>.*?</div>\s*</div>\s*(?=<div class="sm-co-trust">)', "`r`n`r`n  ")
$template = [regex]::Replace($template, '(?s)\s*<div class="sm-co-trust-item">\s*<svg[^>]*>\s*<path d="M3 9l9-7 9 7.*?</svg>\s*14-day Guarantee\s*</div>', '')
$template = [regex]::Replace($template, '(?s)\s*<script>.*?</script>\s*$', "`r`n")

New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
Get-ChildItem -LiteralPath $targetDir -Filter '*.html' -File -ErrorAction SilentlyContinue | Remove-Item -Force

for ($i = 0; $i -lt $modules.Count; $i++) {
  $number = $i + 1
  $numberText = '{0:D2}' -f $number
  $module = $modules[$i]
  $content = $template

  $comment = @"
<!--
  ================================================================
  SCHAFER METHOD - Checkout Left Column
  Module ${numberText}: $($module.Title)
  Kajabi: Checkout Page > Section "Checkout" > Custom Code
  Block width: 12
  ================================================================
-->
"@
  $content = [regex]::Replace($content, '(?s)^<!--.*?-->', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $comment })
  $content = [regex]::Replace($content, '(?s)<div class="sm-co-eyebrow">.*?</div>\s*<h2 class="sm-co-headline">.*?</h2>\s*<p class="sm-co-sub">.*?</p>', @"
<div class="sm-co-eyebrow">
      <span class="sm-co-dot"></span>
      Module ${numberText} &middot; You're one step away
    </div>

    <h2 class="sm-co-headline">
      $(HtmlEncode $module.Lead)<br>
      <span>$(HtmlEncode $module.Accent)</span>
    </h2>

    <p class="sm-co-sub">
      $(HtmlEncode $module.Description)
    </p>
"@)
  $features = BuildFeatures $module
  $content = [regex]::Replace($content, '(?s)(<ul class="sm-co-feats">).*?(</ul>)', "`$1`r`n$features    `$2")
  $schafer = "Sch$([char]0x00E4)fer"
  $content = $content.Replace('SCHAFER', $schafer.ToUpperInvariant()).Replace('Schafer', $schafer)

  $fileName = "module-$numberText-$($module.Slug).html"
  Set-Content -LiteralPath (Join-Path $targetDir $fileName) -Value $content -Encoding utf8
}

foreach ($package in $packages) {
  $content = $template
  $comment = @"
<!--
  ================================================================
  SCHAFER METHOD - Checkout Left Column
  Package: $($package.Title)
  Kajabi: Checkout Page > Section "Checkout" > Custom Code
  Block width: 12
  ================================================================
-->
"@
  $content = [regex]::Replace($content, '(?s)^<!--.*?-->', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $comment })
  $content = [regex]::Replace($content, '(?s)<div class="sm-co-eyebrow">.*?</div>\s*<h2 class="sm-co-headline">.*?</h2>\s*<p class="sm-co-sub">.*?</p>', @"
<div class="sm-co-eyebrow">
      <span class="sm-co-dot"></span>
      $($package.Title) &middot; You're one step away
    </div>

    <h2 class="sm-co-headline">
      $(HtmlEncode $package.Lead)<br>
      <span>$(HtmlEncode $package.Accent)</span>
    </h2>

    <p class="sm-co-sub">
      $(HtmlEncode $package.Description)
    </p>
"@)
  $packageItems = ($package.Bullets | ForEach-Object {
@"
      <li class="sm-co-feat">
        <span class="sm-co-feat-icon">
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
            <path d="M1 4l2.5 2.5L9 1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <div>
          <strong>$(HtmlEncode $_[0])</strong>
          <span>$(HtmlEncode $_[1])</span>
        </div>
      </li>
"@
  }) -join ""
  $content = [regex]::Replace($content, '(?s)(<ul class="sm-co-feats">).*?(</ul>)', "`$1`r`n$packageItems    `$2")
  $content = $content.Replace('Inside this module', 'Inside this package')
  $schafer = "Sch$([char]0x00E4)fer"
  $content = $content.Replace('SCHAFER', $schafer.ToUpperInvariant()).Replace('Schafer', $schafer)
  Set-Content -LiteralPath (Join-Path $targetDir "package-$($package.Slug).html") -Value $content -Encoding utf8
}

$readme = @"
SCHAFER METHOD - MODULE CHECKOUT CODES

This folder contains 20 standalone module HTML files and 3 package HTML files.
Copy an entire file into Kajabi:
Checkout Page > Edit > Section "Checkout" > Add Block > Custom Code.
Block width: 12.

Removed from every updated module:
- coach quote card;
- money-back guarantee, including the trust-row mention;
- FAQ and its JavaScript.

Each module has a unique number, title, headline, description, and four Inside this module points.

Package files:
- package-starter.html (7 modules, 6 months);
- package-classic.html (14 modules, 6 months);
- package-elite.html (20 modules, 12 months).
"@
Set-Content -LiteralPath (Join-Path $targetDir 'README.txt') -Value $readme -Encoding utf8

Write-Output "Created $($modules.Count) modules in $targetDir"

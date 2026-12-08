# cryonicos.com

The website of Cryonic OS, <https://cryonicos.com/>. Plain HTML and CSS written by hand: no build step, no framework,
and nothing loaded from another host. GitHub Pages serves this repository's `main` branch as it is. The ISO itself is
on the Internet Archive (archive.org); the site links to it.

This page is for whoever looks after the site: how it is laid out, what changes for a new ISO, and how to publish it on
GitHub Pages at cryonicos.com. Written 2026-12-07, for build 55.

## Before the site goes live

Do it in this order.

1. **Make `CryonicSystemsLLC/Cryonic-OS` public,** with `main` as its default branch, before you upload to
   archive.org (step 3): the `NOTICE.txt` beside the ISO names that repository for the source code and for
   reports, and an item can be downloaded as soon as it is uploaded. Every guide, report and licence link on the
   site points into it too ([the list](#links-into-the-cryonic-os-repository)); until it is public they lead to
   GitHub's 404 page.
2. **Turn on private vulnerability reporting** in that repository: Settings > Advanced Security (in the "Security
   and quality" part of the sidebar) > Private vulnerability reporting > Enable. The site sends security reports to
   `SECURITY.md`, which tells people to use it.
3. **The release on archive.org.** One item, identifier `cryonic-os-4-build55`, with four files:
   - `cryonic-os-4-build55-amd64.iso`: build 55's public ISO under this name. No `~` in it: browsers built on
     Chromium save a `~` as `_`, and the check on the page then finds no file;
   - `SHA256SUMS`: one line, the ISO's SHA-256 in 64 lower-case hexadecimal digits, two spaces, and
     `cryonic-os-4-build55-amd64.iso`, which is what `sha256sum cryonic-os-4-build55-amd64.iso` prints;
   - `LICENSE` and `NOTICE.txt`, from the root of the Cryonic-OS repository.

   archive.org adds its own `_files.xml` and `_meta.xml`, and for most community uploads
   `cryonic-os-4-build55_archive.torrent`. Not in every collection: where it makes none, archive.org makes one on
   request ([its help page on torrents](https://help.archive.org/help/archive-bittorrents/) says how). An item's
   identifier can never be changed once it exists, so type it exactly. Upload all four files before the site goes
   live: archive.org makes the torrent again whenever an item changes, the earlier torrent goes stale, and the
   new one can be missing for minutes or hours meanwhile (in rare cases a day or more). When the upload has
   finished, open <https://archive.org/download/cryonic-os-4-build55/> and check that the four files and the
   torrent are listed. If the torrent is not there, take the Torrent item out of the Download list in `index.html`
   until it is.
4. **Check the size and the checksum** in `index.html`. They were filled in from build 55's public ISO: `5.2 GB`
   (5,168,375,808 bytes) and SHA-256 `819224d41e786577e3aea52461e68a2401816d463aca0495e6e71879de7e85d4`. The file
   you uploaded must be that one, with that SHA-256 in its `SHA256SUMS`. If you uploaded another, put in its values
   with the command in [A new ISO](#a-new-iso).
5. **Publish:** [GitHub Pages and the DNS](#github-pages-and-the-dns).
6. **Check the live site.** The button downloads the ISO; the greyed-out update button under it does nothing, as it
   should until there is an update package ([the update button](#the-update-button)). The three check commands print
   `OK` for the downloaded file. Under Download, the SHA256SUMS, Torrent, LICENSE and NOTICE.txt links each open or
   download their file, and "All files of this release" opens the item's page. The two report links open the
   Hardware report and Bug report forms ([the list](#links-into-the-cryonic-os-repository)). Each screenshot in See it
   opens its full-size picture. <https://www.cryonicos.com/> ends at <https://cryonicos.com/>. A made-up address, such
   as <https://cryonicos.com/nothing>, shows the 404 page in the site's colours.

## What is here

| File | What it holds |
|---|---|
| `index.html` | The home page and download page in one: the hero with the Download button and the update button under it, "This is a test build", What you get, See it (six screenshots), Download (file, size, SHA-256, the archive.org links), What you need, Check the download, Read before you install, How updates work (the update button again), Report, Privacy on this site, and the small print |
| `install.html` | The short install guide: writing the stick on Windows, macOS and Linux, starting from it with Secure Boot on, the installer's choices, the first start, and where to get help. It links the full guides in the Cryonic-OS repository's `docs/` |
| `404.html` | What GitHub Pages shows at any address that has no page. Its links start at the site's root (`/assets/site.css`), because it is shown at every depth of the site |
| `assets/site.css` | The one stylesheet: light and dark themes (`prefers-color-scheme`), the layout from 360 px wide up, Windows' contrast themes (`forced-colors`), print |
| `assets/copy.js` | The Copy buttons beside the checksum and the commands. Progressive enhancement: without it every page reads and downloads the same, and the text stays selectable |
| `assets/cryonic.svg` | The Cryonic logo, byte for byte `packages/cryonic-artwork/icons/cryonic.svg` of the Cryonic-OS repository |
| `assets/johns-hopkins-inlet.jpg` | The hero photograph, Cryonic's default wallpaper (`packages/cryonic-artwork/backgrounds/johns-hopkins-inlet.jpg`), 1920x1080, about 261 KB |
| `assets/screens/` | The six screenshots of See it, each twice: a full-size JPEG (1600x900) and a thumbnail for the grid (640x360). [The screenshots](#the-screenshots) says what each shows and how to replace them |
| `favicon.ico`, `apple-touch-icon.png` | The logo at 16, 32 and 48 px (rounded tile, as in the SVG) and at 180 px (square tile: iOS rounds the corners itself) |
| `CNAME` | `cryonicos.com`: the custom domain GitHub Pages serves |
| `.nojekyll` | Empty. It tells GitHub Pages to publish the files as they are, without Jekyll |
| `robots.txt` | Every page may be indexed |
| `LICENSE` | CC BY-SA 4.0 for the text and design; what it does not cover (the name, the logo, the photograph) |
| `.gitattributes` | LF line endings for every text file |

The photograph was made from the wallpaper with Windows PowerShell 5.1 and .NET's System.Drawing: scaled from
3840x2160 to 1920x1080 (the same 16:9) with high-quality bicubic resampling and saved as a baseline JPEG at quality
75. The file holds no metadata: no EXIF, no colour profile, no XMP (the wallpaper had none either). The favicon and the
touch icon were drawn the same way from the logo's three paths.

## A new ISO

Every place that changes for a new build, here for build 56 over build 55. Nothing else in the site names a build. The
screenshots do not name one either, but they show build 55: [the screenshots](#the-screenshots) says when to replace
them.

| What | Where | How many |
|---|---|---|
| The archive.org identifier and file names: `cryonic-os-4-build55` (the item), `cryonic-os-4-build55-amd64.iso` (the ISO), `cryonic-os-4-build55_archive.torrent` (the torrent) | `index.html`: the Download button, "All files of this release", the four links of Download, the file name, the three check commands, the line under them, NOTICE.txt in the small print. `install.html`: the two `dd` commands | 17 (15 without the Torrent item) and 2 (the string `build55`) |
| The build number in the text: `Build 55`, `build 55` | `index.html`: the line above the title, the button, "This is a test build", the line under Download, and the update button's note, "None yet: build 55 is the newest", in the hero and in How updates work | 6 |
| The size, `5.2 GB` for build 55 | `index.html`: the button and the Size line | 2 |
| The SHA-256, 64 lower-case hexadecimal digits, build 55's for now | `index.html`: the SHA-256 line and the three check commands | 4 |

Write the size as the button should show it, with one decimal, for example `5.1 GB`. The checksum must be the ISO's
own, the same as in its `SHA256SUMS`.

This does all four in Windows PowerShell 5.1, in the site's folder, and keeps the files' LF line ends. Put in the new
values first. The old ones must be what the page shows now, build 55's here:

```powershell
$oldBuild = '55';     $newBuild = '56'   # the new build's number
$oldSize  = '5.2 GB'; $newSize  = 'put the size here'
$oldSha   = '819224d41e786577e3aea52461e68a2401816d463aca0495e6e71879de7e85d4'
$newSha   = 'put the 64 hexadecimal digits here'
foreach ($f in 'index.html', 'install.html') {
  if ($newSize -cnotmatch '^\d+\.\d GB$' -or $newSha -cnotmatch '^[0-9a-f]{64}$') { throw 'Put in the new size and SHA-256 first: nothing was changed' }
  $p = Join-Path (Get-Location) $f
  $t = [IO.File]::ReadAllText($p)
  $t = $t.Replace("build$oldBuild", "build$newBuild").Replace("Build $oldBuild", "Build $newBuild").Replace("build $oldBuild", "build $newBuild")
  $t = $t.Replace($oldSize, $newSize).Replace($oldSha, $newSha)
  [IO.File]::WriteAllText($p, $t)
}
Select-String -Path index.html, install.html -SimpleMatch -Pattern $oldSha
if ($oldSize -ne $newSize) { Select-String -Path index.html, install.html -SimpleMatch -Pattern $oldSize }
if ($oldBuild -ne $newBuild) { Select-String -Path index.html, install.html -SimpleMatch -Pattern "build$oldBuild", "uild $oldBuild" }
```

The last three lines must print nothing. Then read the two pages again where they speak of the build: "This is a test
build", and the update button's note in the hero and in How updates work. While the button is off, the command keeps
its note true ("None yet: build 56 is the newest"). Once it is on, the note and the link describe the package: if
either names a build (`Build 56` in the note, `build56` in the link's identifier or file name), check that the command
has not changed it, and put it back if it has ([the update button](#the-update-button)).

## The update button

Cryonic's own fixes reach an installed system as an update bundle: one folder, `cryonic-update-b<N>`, of five files
that must stay together (`README.txt`, `update.sh`, `MANIFEST.txt`, `SHA256SUMS`, `payload.tar`). An update package
is that folder in one `.zip` file on archive.org, linked directly, so that one click downloads it.

The home page has a button for the newest package, **Download the latest update**, in two places in `index.html`: in
the hero under the Download button, and in How updates work under "Cryonic's own fixes come as an update bundle". It
is smaller and outlined, never in the Download button's solid ice blue, so that the Download button stays the page's
one primary action. `assets/site.css` styles `.button-update` both ways, off and on: nothing there changes when it is
turned on.

**Off, today.** Until there is a package, both places hold this element (the hero's indented by six spaces, How
updates work's by eight):

```html
<button class="button-update" type="button" disabled>
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 12.9A7.5 7.5 0 1 1 17.3 7.6M17.3 3.6v4h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <span class="button-text"><span class="button-label">Download the latest update</span><span class="button-meta">None yet: build 55 is the newest</span></span>
</button>
```

A `<button>` with `disabled` is greyed out and is not a link: it has no address, does nothing when clicked, is left
out of the Tab order, gets no pointer cursor, and screen readers call it unavailable. Its second line, the note, says
why, so that nobody takes it for a broken site.

**To turn it on,** once the package's `.zip` is on archive.org and downloads from its direct link:

1. In `index.html`, find the two buttons: search for `class="button-update"` (two matches).
2. Replace each whole element, from `<button class="button-update"` to the `</button>` that closes it, with this
   link, at the same indentation:

   ```html
   <a class="button-update" href="URL">
     <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 12.9A7.5 7.5 0 1 1 17.3 7.6M17.3 3.6v4h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
     <span class="button-text"><span class="button-label">Download the latest update</span><span class="button-meta">NOTE</span></span>
   </a>
   ```

   - `URL`: the `.zip`'s direct link, which is `https://archive.org/download/`, the item's identifier, `/` and the
     `.zip`'s file name: the same form as the Download button's link. Not the item's page
     (`https://archive.org/details/` and the identifier), which opens a page instead of downloading.
   - `NOTE`: the note's text changes then. In place of "None yet: build 55 is the newest", say what the package is,
     in the style of the Download button's second line, with the build the package brings and the `.zip`'s size:
     for example `Build NN &middot; .zip &middot; <span class="num">SIZE</span>`.

   Only the opening tag, the closing tag and the note change: the `<svg>` and the label stay as they are.
3. In How updates work, insert this as the first `<li>` of Applying a bundle's `<ol class="steps">`, indented 6 spaces
   like the others:

   ```html
   <li>Unpack the <code>.zip</code> at the top of the stick, or in <code>~/Downloads</code>, so that the folder <code>cryonic-update-b&lt;N&gt;</code> itself lies there, not inside another folder. In Cryonic's file manager, right-click the <code>.zip</code> and choose Extract Here. Windows' Extract All proposes a new folder named after the <code>.zip</code>: give it the stick itself as the place instead.</li>
   ```
4. Check, on the live site, that each of the two buttons downloads the `.zip` in one click, and in the site's folder
   that `Select-String -Path index.html -SimpleMatch -Pattern 'None yet'` prints nothing.

For a newer package, change the `URL` and the note in both places. To turn the button off again, put back the
`<button>` above in both places, with the newest build's number in its note, and take the `<li>` of step 3 out of
Applying a bundle.

## The screenshots

See it, after What you get, shows six screenshots of build 55, all taken in a virtual machine (QEMU) at 1920x1080: the
installer in the live session of the public ISO, and an installed system with the account Alex and the host name
`cryonic`. They stand in one column up to 40rem (640 px) wide, as on a phone, in two up to 64rem (1024 px) and in three
above that. Each thumbnail is a plain link to its full-size picture, with no script.

They are in `assets/screens/`, two JPEGs for each: `<name>.jpg`, 1600x900, and `<name>-thumb.jpg`, 640x360, for the
grid.

| Name | What it shows |
|---|---|
| `desktop-menu` | The desktop with the Cinnamon menu open |
| `welcome` | Cryonic's welcome page in Firefox, at the top of the page |
| `files` | Files (Nemo) on the home folder |
| `terminal` | The terminal running `fastfetch`. Its hardware lines are the virtual machine's, as the line under the heading says |
| `login` | The login screen |
| `installer` | The installer at its second step, Location |

Each was scaled from its 1920x1080 PNG with Windows PowerShell 5.1 and System.Drawing (high-quality bicubic) and saved
as a baseline JPEG at quality 80, with no metadata: no EXIF, no colour profile, no XMP. The full-size pictures are 174
to 201 KB each. The page loads only the thumbnails, about 233 KB in all, and only when the reader scrolls near them
(`loading="lazy"`).

See it names no build, so the command in [A new ISO](#a-new-iso) leaves it alone. When a new build changes what the
pictures show (the wallpaper, the menu, the welcome page, the installer), replace them:

1. **Take new screenshots,** PNGs at 1920x1080, of the installer and of a fresh install. Nothing in them may describe
   anyone's own computer, home or network, and nothing may be private: give the account a natural, neutral name (Alex
   here) and the computer a plain host name (`cryonic` here). No test or CI marker, no serial console, no terminal
   full of test output, no notification, no password. Look at every picture before you keep it, its corners and the
   panel's tray included. The pictures show the system as it is, its programs' own icons included (Firefox's sits in
   the panel); `docs/third-party-marks.md` does not say whether its rule of no vendor logos covers a screenshot.
2. **Make the JPEGs.** In the site's folder, put the PNGs' folder in `$src` and their file names in `$shots`, and run
   this in Windows PowerShell 5.1. It writes the twelve files over the old ones and lists them:

   ```powershell
   $src = 'C:\path\to\screenshots'      # the folder that holds the new PNGs, each 1920x1080
   $shots = [ordered]@{                    # each picture's name on the site, and the PNG it is made from
     'desktop-menu' = '04-menu.png'
     'welcome'      = '05-welcome-page.png'
     'files'        = '07-files.png'
     'terminal'     = '09-terminal-fastfetch.png'
     'login'        = '01-login.png'
     'installer'    = '12-installer-location.png'
   }
   Add-Type -AssemblyName System.Drawing
   $jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
   $quality = New-Object System.Drawing.Imaging.EncoderParameters 1
   $quality.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]80)
   $edges = New-Object System.Drawing.Imaging.ImageAttributes
   $edges.SetWrapMode([System.Drawing.Drawing2D.WrapMode]::TileFlipXY)   # no dark seam along the edges
   foreach ($name in $shots.Keys) {
     $png = [System.Drawing.Image]::FromFile((Join-Path $src $shots[$name]))
     if ($png.Width -ne 1920 -or $png.Height -ne 1080) { $png.Dispose(); throw "$($shots[$name]) is not 1920x1080" }
     foreach ($out in @(@(1600, 900, "$name.jpg"), @(640, 360, "$name-thumb.jpg"))) {
       $bmp = New-Object System.Drawing.Bitmap $out[0], $out[1], ([System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
       $g = [System.Drawing.Graphics]::FromImage($bmp)
       $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
       $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
       $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
       $g.DrawImage($png, (New-Object System.Drawing.Rectangle 0, 0, $out[0], $out[1]), 0, 0, 1920, 1080, [System.Drawing.GraphicsUnit]::Pixel, $edges)
       $g.Dispose()
       $bmp.Save((Join-Path (Get-Location) "assets\screens\$($out[2])"), $jpeg, $quality)
       $bmp.Dispose()
     }
     $png.Dispose()
   }
   Get-ChildItem assets\screens | Select-Object Name, Length
   ```

   A full-size picture should stay under about 250 KB. If one is bigger, put a lower number in place of the 80 and run
   it again: the photograph's is 75.
3. **Read See it again** in `index.html`. Each picture's `alt` text and its caption say what it shows: change them
   where a picture changed. To add, drop or rename a picture, change its `<li>` there and its line in `$shots`. Keep
   `width="640" height="360"` and `loading="lazy"` on each thumbnail: with them the browser keeps the picture's place
   before it loads, and loads it only when it is needed. Six fill the rows of two and of three evenly.
4. Open `index.html` from the folder ([Previewing](#previewing)) and click each picture.

## GitHub Pages and the DNS

Read against GitHub's documentation on 2026-12-07 ([sources](#sources)). Do the steps in this order: GitHub asks that
the domain be verified first, and that the custom domain be set on the site before the DNS points at GitHub, so that
nobody else can take it.

1. **Verify the domain for the organization.** On GitHub: your profile picture > Organizations >
   CryonicSystemsLLC > Settings > Pages (under "Code, planning, and automation") > Add a domain > `cryonicos.com` >
   Add domain. GitHub then shows a TXT record, named `_github-pages-challenge-<organization>.cryonicos.com`, and a
   value. Add exactly that TXT record at the domain's registrar. Once it is visible, click Verify. In PowerShell:
   `Resolve-DnsName -Type TXT _github-pages-challenge-CryonicSystemsLLC.cryonicos.com` (put in the name GitHub
   showed). A verified domain covers its immediate subdomains, `www.cryonicos.com` included.
2. **Create the repository and push.** A new repository in the organization, for example
   `CryonicSystemsLLC/cryonicos.com`. If the organization is on GitHub Free, the repository must be public (GitHub
   Pages needs that on the free plans); the site is public either way. Push this repository's `main` to it.
3. **Publish from the branch.** In the new repository: Settings > Pages (under "Code, planning, and automation") >
   Build and deployment > Source: Deploy from a branch > Branch: `main`, folder `/ (root)` > Save. `.nojekyll` makes
   GitHub publish the files as they are; GitHub's note of 2024-07-08 says a branch with `.nojekyll` does not need
   GitHub Actions for this.
4. **Check the custom domain.** Same page, Custom domain. A site published from a branch keeps its custom domain in
   the `CNAME` file, and this repository's already says `cryonicos.com`, so the field should show it once the site
   is published. If it is empty, type `cryonicos.com` and Save. If GitHub commits a `CNAME` of its own to `main`,
   pull it before your next push.
5. **The DNS records,** at the registrar, for `cryonicos.com`:

   | Type | Name | Value |
   |---|---|---|
   | A | `@` (the apex) | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `cryonicsystemsllc.github.io` |

   The CNAME's value is the organization's default Pages domain, without the repository's name. Remove any other A,
   AAAA or CNAME record for `@` and `www` (a registrar's parking page, for one), and add no wildcard record such as
   `*.cryonicos.com`: GitHub warns that it invites a takeover even of a verified domain. With the apex as the custom
   domain and `www` pointed at GitHub, GitHub sends `www.cryonicos.com` to `cryonicos.com` by itself.

   If the registrar lists any CAA record for `cryonicos.com`, add one more, `CAA  @  0 issue "letsencrypt.org"`:
   GitHub says that where there are CAA records, one must allow `letsencrypt.org`, or the site gets no HTTPS. If
   there are no CAA records, add none.
6. **Wait, and check.** DNS changes can take up to 24 hours. In PowerShell (Windows has no `dig`):
   `Resolve-DnsName cryonicos.com -Type A`, `Resolve-DnsName cryonicos.com -Type AAAA` and
   `Resolve-DnsName www.cryonicos.com -Type CNAME` must give the values above.
7. **Enforce HTTPS.** Settings > Pages > Enforce HTTPS, once GitHub offers it: that can take up to 24 hours after the
   domain is set. If it is still not offered a day after the DNS checks pass, Remove the custom domain, type it
   again and Save, which GitHub says can be needed to start HTTPS after a DNS change. GitHub commits each of those
   changes to `CNAME`: pull before your next push.

GitHub Pages' limits, for scale: a published site of at most 1 GB and a soft limit of 100 GB of traffic a month. This
site is about 1.7 MB, 1.3 MB of it the screenshots, and the ISO's traffic is archive.org's, not GitHub's.

## Links into the Cryonic-OS repository

The site links these, on `main` of <https://github.com/CryonicSystemsLLC/Cryonic-OS>. They work once the repository
is public, and only while these files and headings keep their names there.

| Link | From |
|---|---|
| The repository itself | index.html (What you get, footer), install.html (footer) |
| `/issues/new?template=hardware_report.yml` and `/issues/new?template=bug_report.yml` (the Hardware report and Bug report forms, `.github/ISSUE_TEMPLATE/`) | index.html, Report |
| `SECURITY.md` | index.html, Report |
| `TRADEMARKS.md` | both pages, the small print |
| `docs/install.md`, and its heading "Start the installer" | index.html, install.html |
| `docs/known-limitations.md` | index.html, footers |
| `docs/gpu.md`, `docs/secure-boot.md`, `docs/ai.md`, `docs/steam.md`, `docs/privacy.md` | index.html |
| `docs/when-it-breaks.md`, and its heading "An update from a stick" | index.html, install.html |
| `docs/hardware-qa.md`, heading "2. Write the stick, and check it" | install.html |

GitHub documents the `template` parameter for templates in `.github/ISSUE_TEMPLATE/`, but its only example is a
Markdown template, and these two are forms (`.yml`). Once the repository is public, check that each report link opens
its own form. If one does not, point both at `/issues/new/choose`, which lists the forms.

## Rules this site keeps

- **Nothing from another host.** No CDN, no web fonts (the pages use the reader's own system fonts), no analytics, no
  cookies, no embeds. Each page carries a Content-Security-Policy in a `<meta>` tag that lets it load only its own
  files (`default-src 'none'`, then `'self'` for images, the stylesheet and the script), so a third-party file added
  by mistake is refused by the browser. It also refuses inline `style` attributes and inline scripts: put styles in
  `assets/site.css` and code in a file under `assets/`. Each page also asks the browser to send no Referer to the
  sites it links to (`<meta name="referrer" content="no-referrer">`). The page says all this under "Privacy on this
  site": keep it true.
- **Only what is true.** Every statement comes from the Cryonic-OS repository's own pages (`docs/install.md`,
  `docs/known-limitations.md`, `docs/gpu.md`, `docs/secure-boot.md`, `docs/privacy.md`, `docs/when-it-breaks.md`,
  `README.md`, `TRADEMARKS.md`, `NOTICE.txt`, `SECURITY.md`, `packages/cryonic-core/README.md`) or from the
  providers' own documentation. When those change, the site follows. No addresses that do not exist yet (no e-mail
  address), and nothing about anyone's own computers. Three things in `install.html` are general practice, not from
  the project's docs, and the page marks them as untested or hedged: the Rufus example, the macOS `diskutil`/`dd`
  steps and the common boot-menu keys. Rufus's labels were checked against Rufus's own interface text and FAQ
  ([sources](#sources)); check the other two against those tools' own documentation when you can.
- **Other projects' marks** follow `docs/third-party-marks.md`: names in text only, no vendor logo; "built from
  Ubuntu 26.04 LTS packages", never "Ubuntu-powered"; Cinnamon and the Linux Mint project credited once, never
  "Mint-like".
- **The Download button stays the one primary action,** in sight without scrolling on a phone and on a desktop. The
  update button under it is the quieter one: smaller, outlined, never in the Download button's ice blue.
- **Plain files.** No build step; LF line endings; relative links in `index.html` and `install.html`; root-relative
  links in `404.html` only.

## The design

Calm and plain, in Cryonic's own colours. The header, the hero, the page heads and the footer are the Frost navy of
Cryonic's GRUB theme and terminal in both themes; the body follows the reader's light or dark setting.

| Colour | Where it comes from | Used for |
|---|---|---|
| `#080d1a`, `#0b1122`, `#141d38` | Frost's darkest navy, the terminal's background, its "black" (`cryonic-settings` grub-theme README, `cryonic-artwork`'s terminal palette) | Header and footer; the dark theme's background and tint |
| `#acd8ec` | The colour of the word CRYONIC in the Frost picture | The Download button (navy text on it: 12.3:1), the hero's small capitals, focus rings on navy |
| `#406aff`, `#8caeff` | Frost's blue bloom, and the terminal's bright blue | The light theme's accent bar; the dark theme's links |
| `#eef3fa`, `#b4c3dc`, `#8193b8` | Frost's near-white, entry and key-line colours | Text on navy |
| `#1b3a57`, `#e6f4fb`, `#6cc7f0` | The logo's tile, brackets and core | The logo and icons |

Contrast, all at least WCAG AA (4.5:1 for text): light theme text `#0b1122` on `#f6f8fc` 17.7:1, secondary
`#3b4766` 8.7:1, muted `#4f5b78` 6.4:1, links `#2448c8` 7.0:1; dark theme text `#eef3fa` on `#0b1122` 16.9:1,
secondary `#b4c3dc` 10.5:1, muted `#8193b8` 6.1:1 (5.4:1 on the tinted panels), links `#8caeff` 8.6:1. The hero's
shade is at least 74% navy wherever the hero's text can fall, at every width, which keeps that text at 4.5:1 or
better even over pure white snow.

The update button, greyed out, is dimmer than any link near it and still AA, its note included: in How updates work
`#5f6b85` in the light theme (a lighter step of the muted grey; 5.0:1 on the page, 4.8:1 on the tint) and the muted
`#8193b8` in the dark theme (6.1:1), inside a `--border` outline; in the hero, Frost's key-line colour `#8193b8` on
the button's own fill of 65% `#080d1a`, 5.1:1 where the shade is thinnest over pure white. Turned on, it is outlined
in the link colour, with its label in the link colour and its note in the secondary text (light theme 7.4:1 and
9.2:1 on white, 6.6:1 and 8.3:1 on the hover tint; dark theme 7.9:1 and 9.7:1, on hover 7.6:1 and 9.3:1); in the
hero, outlined in `#acd8ec`, `#eef3fa` and `#c3cfe3` on a fill of 45% `#080d1a`, 11.9:1 and 8.4:1 at the thinnest
shade (on hover's 70% `#1c2747`, 11.4:1 and 8.1:1).

## Previewing

Open `index.html` or `install.html` in a browser straight from the folder: the stylesheet, the photograph, the
screenshots and the links within a page work (seen in Edge, 2026-12-07), but a link to the home page (`./`, `./#…`)
opens the folder's file list instead. `404.html` looks right only at the site's root on a server, because its links
start at `/`. The Copy buttons use the clipboard only on `https://` (and `localhost`); elsewhere they select the text
and try the browser's older copy command, and where that fails they say to press Ctrl+C or Cmd+C.

## Sources

Read on 2026-12-07:

- GitHub Docs, [Managing a custom domain for your GitHub Pages
  site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site):
  the A and AAAA addresses, the `www` CNAME, the redirect between `www` and the apex, the order of the steps, no
  wildcard records, Enforce HTTPS within 24 hours, the `CNAME` file commit.
- GitHub Docs, [Verifying your custom domain for GitHub
  Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages):
  the organization's steps, the `_github-pages-challenge-` TXT record, immediate subdomains covered.
- GitHub Docs, [Creating a GitHub Pages
  site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site): on GitHub
  Free and GitHub Free for organizations the repository must be public.
- GitHub Docs, [Configuring a publishing
  source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site),
  [What is GitHub Pages?](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
  (visitors' IP addresses are logged and stored for security purposes) and [GitHub Pages
  limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).
- GitHub Changelog, [Sunsetting GitHub Pages' legacy worker](https://github.blog/changelog/2024-07-08-pages-legacy-worker-sunset)
  (2024-07-08): branch deployment needs GitHub Actions unless a `.nojekyll` file is used.
- GitHub Docs, [Troubleshooting custom domains and GitHub
  Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages):
  a site published from a branch keeps its custom domain in the `CNAME` file; where there are CAA records, one must
  have the value `letsencrypt.org` for HTTPS; removing and adding the custom domain again can be needed to start
  HTTPS after a DNS change.
- GitHub Docs, [Configuring private vulnerability reporting for a
  repository](https://docs.github.com/en/code-security/security-advisories/working-with-repository-security-advisories/configuring-private-vulnerability-reporting-for-a-repository).
- GitHub Docs, [Creating an issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue),
  "Creating an issue from a URL query": the `template` parameter works with templates in an `ISSUE_TEMPLATE` folder
  under `.github/`; its example is a Markdown template.
- Internet Archive developer documentation, [Items](https://archive.org/developers/items.html) and the
  [metadata schema](https://archive.org/developers/metadata-schema/index.html), and the Internet Archive blog, [How
  archive.org items are structured](https://blog.archive.org/2011/03/31/how-archive-org-items-are-structured/):
  `https://archive.org/details/<identifier>`, `https://archive.org/download/<identifier>/<filename>`, never a link to a
  numbered server; an identifier is 5 to 100 ASCII letters, digits, `.`, `_` or `-` (the schema's `identifier`
  entry, which suggests keeping below 80), starts with a letter or digit, is unique on archive.org and cannot be
  changed.
- Internet Archive Help Center, [Archive BitTorrents](https://help.archive.org/help/archive-bittorrents/): torrents
  are made automatically for community-contributed items in many collections, and on request for an item that has
  none; they rely on web seeds from archive.org's servers when no peer has the files, need a client that supports
  web seeds, and are made again when an item changes, after which the torrent link may be unavailable for minutes or
  hours (in very rare cases a day or more). The torrent's name, `<identifier>_archive.torrent`, is not on that
  page: it is what archive.org itself lists, in a live item's directory (`https://archive.org/download/mega022`) and
  its metadata (`https://archive.org/metadata/mega022/files`: format "Archive BitTorrent", source "metadata"). The
  Internet Archive blog, [Over 1,000,000 Torrents](https://blog.archive.org/2012/08/07/over-1000000-torrents-of-downloadable-books-music-and-movies/):
  an item's torrent holds its original files and archive.org's derived and metadata files.
- Internet Archive blog, [Reader privacy at the Internet
  Archive](https://blog.archive.org/2013/10/25/reader-privacy-at-the-internet-archive/), for the address of its terms
  and privacy policy, <https://archive.org/about/terms.php>.
- Rufus, its [FAQ](https://github.com/pbatard/rufus/wiki/FAQ) and its English interface text
  ([`res/loc/rufus.loc`](https://github.com/pbatard/rufus/blob/master/res/loc/rufus.loc)): for an ISOHybrid image
  Rufus asks how to write it, "Write in ISO Image mode (Recommended)" or "Write in DD Image mode", and for an
  ISOHybrid image that cannot be written in ISO mode it uses DD mode without asking. Not seen with Cryonic's ISO.

## Licence

The text and design are CC BY-SA 4.0; the Cryonic name and logo are not under that licence, and the photograph is in
the public domain. [LICENSE](LICENSE) has the details.

# cryonicos.com

The website of Cryonic OS, <https://cryonicos.com/>. Plain HTML and CSS written by hand: no build step, no framework,
and nothing loaded from another host. GitHub Pages serves this repository's `main` branch as it is. The ISO itself is
on the Internet Archive (archive.org); the site links to it.

This page is for whoever looks after the site: how it is laid out, what changes for a new ISO, and how to publish it on
GitHub Pages at cryonicos.com. Written 2026-12-07, for build 55.

## Before the site goes live

None of this is done yet.

1. **The release on archive.org.** One item, identifier `cryonic-os-4-build55`, with four files:
   - `cryonic-os-4-build55-amd64.iso`: build 55's public ISO under this name. No `~` in it: browsers built on
     Chromium save a `~` as `_`, and the check on the page then finds no file;
   - `SHA256SUMS`: one line, the ISO's SHA-256 in 64 lower-case hexadecimal digits, two spaces, and
     `cryonic-os-4-build55-amd64.iso`, which is what `sha256sum cryonic-os-4-build55-amd64.iso` prints;
   - `LICENSE` and `NOTICE.txt`, from the root of the Cryonic-OS repository.

   archive.org adds `cryonic-os-4-build55_archive.torrent` by itself, with its own `_files.xml` and `_meta.xml`. An
   item's identifier can never be changed once it exists, so type it exactly. Upload all four files before the site
   goes live: archive.org makes the torrent again whenever an item changes, and the earlier torrent goes stale.
2. **Fill in the two placeholders** in `index.html`: `@ISO_SIZE@` (2 places) and `@ISO_SHA256@` (4 places). See
   [A new ISO](#a-new-iso); the command there does it.
3. **Make `CryonicSystemsLLC/Cryonic-OS` public,** with `main` as its default branch, before the site goes live or
   with it. Every guide, report and licence link on the site points into it
   ([the list](#links-into-the-cryonic-os-repository)); until it is public they lead to GitHub's 404 page.
4. **Turn on private vulnerability reporting** in that repository: Settings > Advanced Security (in the "Security
   and quality" part of the sidebar) > Private vulnerability reporting > Enable. The site sends security reports to
   `SECURITY.md`, which tells people to use it.
5. **Publish:** [GitHub Pages and the DNS](#github-pages-and-the-dns).
6. **Check the live site.** The button downloads the ISO. The three check commands print `OK` for the downloaded
   file. <https://www.cryonicos.com/> ends at <https://cryonicos.com/>. A made-up address, such as
   <https://cryonicos.com/nothing>, shows the 404 page in the site's colours.

## What is here

| File | What it holds |
|---|---|
| `index.html` | The home page and download page in one: the hero with the Download button, "This is a test build", What you get, Download (file, size, SHA-256, the archive.org links), What you need, Check the download, How updates work, Read before you install, Report, Privacy on this site, and the small print |
| `install.html` | The short install guide: writing the stick on Windows, macOS and Linux, starting from it with Secure Boot on, the installer's choices, beside Windows, the first start, and where to get help. It links the full guides in the Cryonic-OS repository's `docs/` |
| `404.html` | What GitHub Pages shows at any address that has no page. Its links start at the site's root (`/assets/site.css`), because it is shown at every depth of the site |
| `assets/site.css` | The one stylesheet: light and dark themes (`prefers-color-scheme`), the layout from 360 px wide up, print |
| `assets/copy.js` | The Copy buttons beside the checksum and the commands. Progressive enhancement: without it every page reads and downloads the same, and the text stays selectable |
| `assets/cryonic.svg` | The Cryonic logo, byte for byte `packages/cryonic-artwork/icons/cryonic.svg` of the Cryonic-OS repository |
| `assets/johns-hopkins-inlet.jpg` | The hero photograph, Cryonic's default wallpaper (`packages/cryonic-artwork/backgrounds/johns-hopkins-inlet.jpg`), 1920x1080, about 261 KB |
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

Every place that changes for a new build, here for build 56 over build 55. Nothing else in the site names a build.

| What | Where | How many |
|---|---|---|
| The archive.org identifier and file names: `cryonic-os-4-build55` (the item), `cryonic-os-4-build55-amd64.iso` (the ISO), `cryonic-os-4-build55_archive.torrent` (the torrent) | `index.html`: the Download button, "All files of this release", the four links of Download, the file name, the three check commands, the line under them, NOTICE.txt in the small print. `install.html`: the two `dd` commands | 17 and 2 (the string `build55`) |
| The build number in the text: `Build 55`, `build 55` | `index.html`: the line above the title, the button, "This is a test build", the line under Download, "None yet for build 55" in How updates work | 5 |
| The size, `@ISO_SIZE@` the first time | `index.html`: the button and the Size line | 2 |
| The SHA-256, `@ISO_SHA256@` the first time, 64 lower-case hexadecimal digits | `index.html`: the SHA-256 line and the three check commands | 4 |

Write the size as the button should show it, with one decimal, for example `5.1 GB`. The checksum must be the ISO's
own, the same as in its `SHA256SUMS`.

This does all four in Windows PowerShell 5.1, in the site's folder, and keeps the files' LF line ends. Put in the new
values first; for the first fill, leave `$oldBuild` at `55` and `$newBuild` at `55`:

```powershell
$oldBuild = '55';         $newBuild = '56'
$oldSize  = '@ISO_SIZE@'; $newSize  = '5.1 GB'
$oldSha   = '@ISO_SHA256@'; $newSha = 'put the 64 hexadecimal digits here'
foreach ($f in 'index.html', 'install.html') {
  $p = Join-Path (Get-Location) $f
  $t = [IO.File]::ReadAllText($p)
  $t = $t.Replace("build$oldBuild", "build$newBuild").Replace("Build $oldBuild", "Build $newBuild").Replace("build $oldBuild", "build $newBuild")
  $t = $t.Replace($oldSize, $newSize).Replace($oldSha, $newSha)
  [IO.File]::WriteAllText($p, $t)
}
Select-String -Path index.html, install.html -SimpleMatch -Pattern '@ISO_'
if ($oldBuild -ne $newBuild) { Select-String -Path index.html, install.html -SimpleMatch -Pattern "build$oldBuild", "uild $oldBuild" }
```

The last two lines must print nothing. Then read the two pages again where they speak of the build: "This is a test
build", and "None yet for build 55" in How updates work, which changes once a bundle exists. For a later size or
checksum, put the old value in `$oldSize` or `$oldSha`.

## Update bundles

When there is an update bundle (`cryonic-update-b<N>`), it goes on archive.org too, and How updates work in
`index.html` links it in place of "None yet for build 55." A bundle is one folder of five files (`README.txt`,
`update.sh`, `MANIFEST.txt`, `SHA256SUMS`, `payload.tar`) that must stay together; one archive.org item per bundle,
holding those five files, keeps them together, and its torrent fetches them all at once. The page would then say to
put all five files into one folder named `cryonic-update-b<N>` on the stick.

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
4. **Set the custom domain.** Same page, Custom domain: `cryonicos.com` > Save. The `CNAME` file already says
   `cryonicos.com`; if GitHub commits a `CNAME` of its own to `main`, pull it before your next push.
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
6. **Wait, and check.** DNS changes can take up to 24 hours. In PowerShell (Windows has no `dig`):
   `Resolve-DnsName cryonicos.com -Type A`, `Resolve-DnsName cryonicos.com -Type AAAA` and
   `Resolve-DnsName www.cryonicos.com -Type CNAME` must give the values above.
7. **Enforce HTTPS.** Settings > Pages > Enforce HTTPS, once GitHub offers it: that can take up to 24 hours after the
   domain is set.

GitHub Pages' limits, for scale: a published site of at most 1 GB and a soft limit of 100 GB of traffic a month. This
site is about 370 KB, and the ISO's traffic is archive.org's, not GitHub's.

## Links into the Cryonic-OS repository

The site links these, on `main` of <https://github.com/CryonicSystemsLLC/Cryonic-OS>. They work once the repository
is public, and only while these files and headings keep their names there.

| Link | From |
|---|---|
| The repository itself | index.html (What you get, footer), install.html (footer) |
| `/issues/new/choose` (the Hardware report and Bug report forms, `.github/ISSUE_TEMPLATE/`) | index.html, Report |
| `SECURITY.md` | index.html, Report |
| `TRADEMARKS.md` | both pages, the small print |
| `docs/install.md`, and its headings "Start the installer" and "Beside Windows or another Linux system: manual partitioning" | index.html, install.html |
| `docs/known-limitations.md` | index.html, footers |
| `docs/gpu.md`, `docs/secure-boot.md`, `docs/ai.md`, `docs/steam.md`, `docs/privacy.md` | index.html |
| `docs/when-it-breaks.md`, and its headings "An update from a stick" and "Recovering a boot" | index.html, install.html |
| `docs/hardware-qa.md`, heading "2. Write the stick, and check it" | install.html |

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
  address), and nothing about anyone's own computers.
- **Other projects' marks** follow `docs/third-party-marks.md`: names in text only, no vendor logo; "built from
  Ubuntu 26.04 LTS packages", never "Ubuntu-powered"; Cinnamon and the Linux Mint project credited once, never
  "Mint-like".
- **The Download button stays the one primary action,** in sight without scrolling on a phone and on a desktop.
- **Plain files.** No build step; LF line endings; relative links in `index.html` and `install.html`, so the pages
  also work from a folder and under `https://cryonicsystemsllc.github.io/cryonicos.com/` before the domain is set;
  root-relative links in `404.html` only.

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

## Previewing

Open `index.html` or `install.html` in a browser straight from the folder: the stylesheet, the photograph and the links
work from there. `404.html` looks right only at the site's root on a server, because its links start at `/`. The Copy
buttons use the clipboard only on `https://` (and `localhost`); elsewhere they select the text and say to press
Ctrl+C.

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
- GitHub Docs, [Configuring private vulnerability reporting for a
  repository](https://docs.github.com/en/code-security/security-advisories/working-with-repository-security-advisories/configuring-private-vulnerability-reporting-for-a-repository).
- Internet Archive developer documentation, [Items](https://archive.org/developers/items.html) and the
  [metadata schema](https://archive.org/developers/metadata-schema/index.html), and the Internet Archive blog, [How
  archive.org items are structured](https://blog.archive.org/2011/03/31/how-archive-org-items-are-structured/):
  `https://archive.org/details/<identifier>`, `https://archive.org/download/<identifier>/<filename>`, never a link to a
  numbered server; an identifier is 5 to 100 letters, digits, `.`, `_` or `-`, starts with a letter or digit, is
  unique on archive.org and cannot be changed.
- Internet Archive Help Center, [Archive BitTorrents](https://help.archive.org/help/archive-bittorrents/): the
  torrents rely on web seeds from archive.org's servers when no peer has the files, need a client that supports web
  seeds, and are made again when an item changes. The torrent's name, `<identifier>_archive.torrent`, is not on that
  page: it is what archive.org itself lists, in a live item's directory (`https://archive.org/download/mega022`) and
  its metadata (`https://archive.org/metadata/mega022/files`: format "Archive BitTorrent", source "metadata"). The
  Internet Archive blog, [Over 1,000,000 Torrents](https://blog.archive.org/2012/08/07/over-1000000-torrents-of-downloadable-books-music-and-movies/):
  an item's torrent holds its original files and archive.org's derived and metadata files.
- Internet Archive blog, [Reader privacy at the Internet
  Archive](https://blog.archive.org/2013/10/25/reader-privacy-at-the-internet-archive/), for the address of its terms
  and privacy policy, <https://archive.org/about/terms.php>.

## Licence

The text and design are CC BY-SA 4.0; the Cryonic name and logo are not licensed, and the photograph is in the public
domain. [LICENSE](LICENSE) has the details.

# Fix iDNES.cz & Lidovky.cz gallery

Show iDNES.cz and Lidovky.cz gallery photos as large as the window, with the caption always visible at the bottom. A large photo shrinks to the window and a click shows it at full size. A small photo keeps its size and a click stretches it to the window. A small panel in the top right corner replaces the gallery header. The add-on is available on [AMO](https://addons.mozilla.org/firefox/addon/fix-idnes-cz-gallery/) for Firefox 154 and later on desktop, and on the [Chrome Web Store](https://chromewebstore.google.com/detail/effdfpeoegkfcnkppnkmokjcphbglllf) for Chrome. Users of Tampermonkey or another user script manager can install the same features as a [user script](https://github.com/soustruh/fix-idnes-cz-gallery/releases/latest/download/fix-idnes-cz-gallery.user.js). In Chrome, the user script manager needs **Allow User Scripts** turned on in its extension details.

**The add-on collects no data at all, not even telemetry.**

1. Clone 🐑
1. Install 🔧

    ```
    npm ci             # Node.js 26 or newer: Prettier, web-ext, and the git hook that refuses unformatted commits
    ```

1. Edit & Format ✏️

    ```
    npm run format     # before a commit, the hook and CI check the same
    ```

    The add-on is one content script: `src/content/content.css` changes the gallery layout, `src/content/content.js` handles the clicks on the photo and adds the panel.

1. Build & Try 📦

    ```
    npm run build      # manifest.template.json + src/ + icons/ → dist/firefox and dist/chrome (both Manifest V3) and dist/userscript, with version 0.0.0
    npm run pack       # builds dist/ and packs dist/chrome into dist/chrome.zip for the Chrome Web Store
    ```

    To try it in Firefox, open `about:debugging`, click **Load Temporary Add-on…** and select `dist/firefox/manifest.json`. In Chrome, open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and select `dist/chrome`.

1. Check 🔎

    ```
    npm run check      # source formatting (Prettier)
    npm run lint       # builds dist/ and checks the Firefox package against the AMO rules (web-ext)
    ```

    CI runs both on every push and pull request.

1. Release 🚀

    Create a draft in GitHub Releases with a plain `N.N.N` tag, for example `1.0.0`, and write the release notes in its description. **Publish release** builds the add-on with the tag as its version. It sends the Firefox package with the notes to AMO and the Chrome package to the Chrome Web Store, where Mozilla and Google review them. Drafts, prereleases, and later edits of the description go nowhere. The Chrome Web Store has no release notes.

    The workflow needs:

    - the repository secrets `AMO_JWT_ISSUER` and `AMO_JWT_SECRET` from [AMO API credentials](https://addons.mozilla.org/developers/addon/api/key/)
    - the repository variables `GCP_WORKLOAD_IDENTITY_PROVIDER` and `GCP_SERVICE_ACCOUNT` for a Google Cloud service account that GitHub Actions can use through [Workload Identity Federation](https://github.com/google-github-actions/auth#workload-identity-federation-through-a-service-account), and that is added under **Account** in the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)

    Store listing texts, screenshots, and the privacy tab change only in the dashboards.

import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const version = process.env.RELEASE_TAG ?? "0.0.0";
const versionPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

const manifestTemplate = "manifest.template.json";
const packagedDirs = ["src", "icons"];

const distDir = "dist";
const firefoxDir = `${distDir}/firefox`;
const chromeDir = `${distDir}/chrome`;
const userScriptDir = `${distDir}/userscript`;

const userScriptName = "fix-idnes-cz-gallery.user.js";
const userScriptUrl = `https://github.com/soustruh/fix-idnes-cz-gallery/releases/latest/download/${userScriptName}`;

const chromeIcons = {
    16: "icons/icon-16.png",
    32: "icons/icon-32.png",
    48: "icons/icon-48.png",
    128: "icons/icon-128.png",
};

// Chrome does not know the Firefox keys, has no address bar icon for add-ons and needs PNG icons.
function toChromeManifest(firefoxManifest) {
    const { browser_specific_settings, page_action, ...manifest } = firefoxManifest;
    return { ...manifest, icons: chromeIcons };
}

function writePackage(targetDir, manifest) {
    for (const dir of packagedDirs) {
        cpSync(dir, `${targetDir}/${dir}`, { recursive: true });
    }
    writeFileSync(`${targetDir}/manifest.json`, JSON.stringify(manifest, null, 4));
}

// User script managers such as Tampermonkey run the content script from one file with a header.
function toUserScript(firefoxManifest) {
    const [contentScript] = firefoxManifest.content_scripts;
    const css = readFileSync(contentScript.css[0], "utf8");
    const js = readFileSync(contentScript.js[0], "utf8");
    const header = [
        "// ==UserScript==",
        `// @name         ${firefoxManifest.name}`,
        `// @description  ${firefoxManifest.description}`,
        `// @version      ${firefoxManifest.version}`,
        ...contentScript.matches.map((match) => `// @match        ${match}`),
        "// @run-at       document-idle",
        "// @grant        none",
        `// @downloadURL  ${userScriptUrl}`,
        "// ==/UserScript==",
    ].join("\n");
    const style = `document.head.appendChild(document.createElement("style")).textContent = ${JSON.stringify(css)};`;
    return `${header}\n\n${style}\n\n${js}`;
}

function writeUserScript(targetDir, userScript) {
    mkdirSync(targetDir);
    writeFileSync(`${targetDir}/${userScriptName}`, userScript);
}

if (!versionPattern.test(version)) {
    throw new Error(`Version ${version} must use N.N.N without a suffix`);
}

const firefoxManifest = JSON.parse(readFileSync(manifestTemplate, "utf8"));
firefoxManifest.version = version;

rmSync(distDir, { recursive: true, force: true });
writePackage(firefoxDir, firefoxManifest);
writePackage(chromeDir, toChromeManifest(firefoxManifest));
writeUserScript(userScriptDir, toUserScript(firefoxManifest));

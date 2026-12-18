/* ===== Premium Launcher site settings =====
   Downloads are served from a GitHub Release, so GitHub itself counts every real download and
   every visitor sees the same number (it starts at 0).

   To publish a new file: put it in /release-files (or add it to the APK parts), add a line below
   with its exact file name in "asset", and push. The workflow uploads it to the release.
   Files that are already in the release are kept, so their download counts are never reset.
   For a brand new version use a new file name (counts are stored per file). */
window.SITE = {
  epoch: 2,   // change this number and every visitor's browser forgets the numbers it remembered
  release: { repo: "window1686767-star/Website-", tag: "files-v1" },
  files: {
    launcher: { label: "Download Launcher",                                     asset: "PremiumLauncher-1_0_1.apk" },
    mod121:   { label: "Download Fake Tier and Animation Cape 1.21 to 1.21.11", asset: "fake-tier-animation-cape-combined-1_21-1_21_11-1_0_0.jar" },
    mod26:    { label: "Download Fake Tier and Animation Cape 26.1 to 26.4",    asset: "fake-tier-animation-cape-combined-26_1-26_4-1_0_0.jar" }
  }
};

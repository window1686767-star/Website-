/* ===== Premium Launcher site settings =====
   To update a file: copy the new file into /files and change "src" below.
   Download counts are stored by "id", so they keep counting after you swap a file.

   Counter (shared by all visitors): create a free Firebase Realtime Database,
   set its rules to allow read and write on "counts", then paste its URL here, e.g.
   counterUrl: "https://your-project-default-rtdb.firebaseio.com"
   Leave it empty and counts are saved on each visitor's own device only. */
window.SITE = {
  counterUrl: "",
  files: {
    launcher: { label: "Download Launcher",                                   src: "files/PremiumLauncher-1_0_1.apk" },
    mod121:   { label: "Download Fake Tier and Animation Cape 1.21 to 1.21.11", src: "files/fake-tier-animation-cape-combined-1_21-1_21_11-1_0_0.jar" },
    mod26:    { label: "Download Fake Tier and Animation Cape 26.1 to 26.4",    src: "files/fake-tier-animation-cape-combined-26_1-26_4-1_0_0.jar" }
  }
};

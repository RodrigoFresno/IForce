"use strict";
var CACHE = "iforce-v3";
var FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "sw.js",
  "icon512-v1.png",
  "icon180-v1.png",
  "icon167-v1.png",
  "icon152-v1.png",
  "icon120-v1.png",
  "assets/00-tall.jpg",
  "assets/Add.png",
  "assets/AddFolder.png",
  "assets/ArrowLeft.png",
  "assets/ArrowRight.png",
  "assets/Black.png",
  "assets/Blue.png",
  "assets/ClosingThoughts.png",
  "assets/Default-tall.jpg",
  "assets/EditingPresets.png",
  "assets/FakeSpringboard.png",
  "assets/Flip-n-Swipe.png",
  "assets/FlipIt.png",
  "assets/Green.png",
  "assets/Introduction.png",
  "assets/OrganizeBackground.png",
  "assets/Performance.png",
  "assets/PresetEditor-Flip.jpg",
  "assets/Red.png",
  "assets/SortByDate.png",
  "assets/SortByName.png",
  "assets/Springboard1.jpg",
  "assets/Springboard2.jpg",
  "assets/ToolTip.png",
  "assets/ToolbarBackground.png",
  "assets/TypicalPerformance.png",
  "assets/Undo.png",
  "assets/Yellow.png",
  "assets/iForceBackground-tall.jpg",
  "assets/iForceBackground.jpg",
  "assets/iForceSplash-tall.jpg",
  "assets/instr-angle.jpg",
  "assets/instr-delete.jpg",
  "assets/instr-doodle.jpg",
  "assets/instr-draw-a.jpg",
  "assets/instr-editor-abcd.jpg",
  "assets/instr-editor-abcd2.jpg",
  "assets/instr-editor-new.jpg",
  "assets/instr-flip.jpg",
  "assets/instr-modern-screenshot.jpg",
  "assets/instr-neck.jpg",
  "assets/instr-speed.jpg",
  "assets/instr-threefinger.jpg",
  "assets/instr-twofinger.jpg"
];
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(FILES); })
      .then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      });
    })
  );
});

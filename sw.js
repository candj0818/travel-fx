// 오프라인에서도 앱 화면이 열리도록 기본 파일만 저장 (환율은 페이지가 localStorage에 저장)
const CACHE = "fx-v5";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-180.png", "./icon-512.png", "./flags/kr.png", "./flags/us.png", "./flags/jp.png", "./flags/eu.png", "./flags/cn.png", "./flags/vn.png", "./flags/th.png", "./flags/tw.png", "./flags/hk.png", "./flags/mo.png", "./flags/sg.png", "./flags/ph.png", "./flags/my.png", "./flags/id.png", "./flags/kh.png", "./flags/la.png", "./flags/mn.png", "./flags/in.png", "./flags/np.png", "./flags/lk.png", "./flags/mv.png", "./flags/au.png", "./flags/nz.png", "./flags/gb.png", "./flags/ch.png", "./flags/cz.png", "./flags/hu.png", "./flags/pl.png", "./flags/se.png", "./flags/no.png", "./flags/dk.png", "./flags/is.png", "./flags/tr.png", "./flags/ae.png", "./flags/eg.png", "./flags/ca.png", "./flags/mx.png", "./flags/br.png", "./flags/kz.png", "./flags/uz.png", "./flags/ru.png", "./flags/za.png", "./flags/ge.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return; // 환율 API는 그대로 네트워크로
  // 네트워크 먼저, 안 되면 저장본
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});

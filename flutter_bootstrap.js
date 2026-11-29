(()=>{var C={blink:!0,gecko:!1,webkit:!1,unknown:!1},R=()=>navigator.vendor==="Google Inc."||navigator.userAgent.includes("Edg/")?"blink":navigator.vendor==="Apple Computer, Inc."?"webkit":navigator.vendor===""&&navigator.userAgent.includes("Firefox")?"gecko":"unknown",L=R(),x=()=>typeof ImageDecoder>"u"?!1:L==="blink",K=()=>typeof Intl.v8BreakIterator<"u"&&typeof Intl.Segmenter<"u",B=()=>{let i=[0,97,115,109,1,0,0,0,1,5,1,95,1,120,0];return WebAssembly.validate(new Uint8Array(i))},w={browserEngine:L,hasImageCodecs:x(),hasChromiumBreakIterators:K(),supportsWasmGC:B(),crossOriginIsolated:window.crossOriginIsolated};function c(...i){return new URL(T(...i),document.baseURI).toString()}function T(...i){return i.filter(e=>!!e).map((e,r)=>r===0?I(e):z(I(e))).filter(e=>e.length).join("/")}function z(i){let e=0;for(;e<i.length&&i.charAt(e)==="/";)e++;return i.substring(e)}function I(i){let e=i.length;for(;e>0&&i.charAt(e-1)==="/";)e--;return i.substring(0,e)}function U(i,e){return i.canvasKitBaseUrl?i.canvasKitBaseUrl:e.engineRevision&&!e.useLocalCanvasKit?T("https://www.gstatic.com/flutter-canvaskit",e.engineRevision):"canvaskit"}var v=class{constructor(){this._scriptLoaded=!1}setTrustedTypesPolicy(e){this._ttPolicy=e}async loadEntrypoint(e){let{entrypointUrl:r=c("main.dart.js"),onEntrypointLoaded:t,nonce:n}=e||{};return this._loadJSEntrypoint(r,t,n)}async load(e,r,t,n,s){s??=u=>{u.initializeEngine(t).then(m=>m.runApp())};let{entrypointBaseUrl:a}=t,{entryPointBaseUrl:o}=t;if(!a&&o&&(console.warn("[deprecated] `entryPointBaseUrl` is deprecated and will be removed in a future release. Use `entrypointBaseUrl` instead."),a=o),e.compileTarget==="dart2wasm")return this._loadWasmEntrypoint(e,r,a,s);{let u=e.mainJsPath??"main.dart.js",m=c(a,u);return this._loadJSEntrypoint(m,s,n)}}didCreateEngineInitializer(e){typeof this._didCreateEngineInitializerResolve=="function"&&(this._didCreateEngineInitializerResolve(e),this._didCreateEngineInitializerResolve=null,delete _flutter.loader.didCreateEngineInitializer),typeof this._onEntrypointLoaded=="function"&&this._onEntrypointLoaded(e)}_loadJSEntrypoint(e,r,t){let n=typeof r=="function";if(!this._scriptLoaded){this._scriptLoaded=!0;let s=this._createScriptTag(e,t);if(n)console.debug("Injecting <script> tag. Using callback."),this._onEntrypointLoaded=r,document.head.append(s);else return new Promise((a,o)=>{console.debug("Injecting <script> tag. Using Promises. Use the callback approach instead!"),this._didCreateEngineInitializerResolve=a,s.addEventListener("error",o),document.head.append(s)})}}async _loadWasmEntrypoint(e,r,t,n){if(!this._scriptLoaded){this._scriptLoaded=!0,this._onEntrypointLoaded=n;let{mainWasmPath:s,jsSupportRuntimePath:a}=e,o=c(t,s),u=c(t,a);this._ttPolicy!=null&&(u=this._ttPolicy.createScriptURL(u));let p=(await import(u)).compileStreaming(fetch(o)),l;e.renderer==="skwasm"?l=(async()=>{let d=await r.skwasm;return window._flutter_skwasmInstance=d,{skwasm:d.wasmExports,skwasmWrapper:d,ffi:{memory:d.wasmMemory}}})():l=Promise.resolve({}),await(await(await p).instantiate(await l,{loadDynamicModule:async(d,S)=>{let j=fetch(c(t,d)),_=c(t,S);this._ttPolicy!=null&&(_=this._ttPolicy.createScriptURL(_));let A=import(_);return[await j,await A]}})).invokeMain()}}_createScriptTag(e,r){let t=document.createElement("script");t.type="application/javascript",r&&(t.nonce=r);let n=e;return this._ttPolicy!=null&&(n=this._ttPolicy.createScriptURL(e)),t.src=n,t}};async function E(i,e,r){if(e<0)return i;let t,n=new Promise((s,a)=>{t=setTimeout(()=>{a(new Error(`${r} took more than ${e}ms to resolve. Moving on.`,{cause:E}))},e)});return Promise.race([i,n]).finally(()=>{clearTimeout(t)})}var h=class{setTrustedTypesPolicy(e){this._ttPolicy=e}loadServiceWorker(e){if(!e)return console.debug("Null serviceWorker configuration. Skipping."),Promise.resolve();if(!("serviceWorker"in navigator)){let o="Service Worker API unavailable.";return window.isSecureContext||(o+=`
The current context is NOT secure.`,o+=`
Read more: https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts`),Promise.reject(new Error(o))}let{serviceWorkerVersion:r,serviceWorkerUrl:t=c(`flutter_service_worker.js?v=${r}`),timeoutMillis:n=4e3}=e,s=t;this._ttPolicy!=null&&(s=this._ttPolicy.createScriptURL(s));let a=navigator.serviceWorker.register(s).then(o=>this._getNewServiceWorker(o,r)).then(this._waitForServiceWorkerActivation);return E(a,n,"prepareServiceWorker")}async _getNewServiceWorker(e,r){if(!e.active&&(e.installing||e.waiting))return console.debug("Installing/Activating first service worker."),e.installing||e.waiting;if(e.active.scriptURL.endsWith(r))return console.debug("Loading from existing service worker."),e.active;{let t=await e.update();return console.debug("Updating service worker."),t.installing||t.waiting||t.active}}async _waitForServiceWorkerActivation(e){if(!e||e.state==="activated")if(e){console.debug("Service worker already active.");return}else throw new Error("Cannot activate a null service worker!");return new Promise((r,t)=>{e.addEventListener("statechange",()=>{e.state==="activated"&&(console.debug("Activated new service worker."),r())})})}};var g=class{constructor(e,r="flutter-js"){let t=e||[/\.js$/,/\.mjs$/];window.trustedTypes&&(this.policy=trustedTypes.createPolicy(r,{createScriptURL:function(n){if(n.startsWith("blob:"))return n;let s=new URL(n,window.location),a=s.pathname.split("/").pop();if(t.some(u=>u.test(a)))return s.toString();console.error("URL rejected by TrustedTypes policy",r,":",n,"(download prevented)")}}))}};var k=i=>{let e=WebAssembly.compileStreaming(fetch(i));return(r,t)=>((async()=>{let n=await e,s=await WebAssembly.instantiate(n,r);t(s,n)})(),{})};var W=(i,e,r,t)=>(window.flutterCanvasKitLoaded=(async()=>{if(window.flutterCanvasKit)return window.flutterCanvasKit;let n=r.hasChromiumBreakIterators&&r.hasImageCodecs;if(!n&&e.canvasKitVariant=="chromium")throw"Chromium CanvasKit variant specifically requested, but unsupported in this browser";let s=n&&e.canvasKitVariant!=="full",a=t;e.canvasKitVariant=="experimentalWebParagraph"?a=c(a,"experimental_webparagraph"):s&&(a=c(a,"chromium"));let o=c(a,"canvaskit.js");i.flutterTT.policy&&(o=i.flutterTT.policy.createScriptURL(o));let u=k(c(a,"canvaskit.wasm")),m=await import(o);return window.flutterCanvasKit=await m.default({instantiateWasm:u}),window.flutterCanvasKit})(),window.flutterCanvasKitLoaded);var P=async(i,e,r,t)=>{let s=!r.hasImageCodecs||!r.hasChromiumBreakIterators?"skwasm_heavy":"skwasm",a=c(t,`${s}.js`),o=a;i.flutterTT.policy&&(o=i.flutterTT.policy.createScriptURL(o));let u=k(c(t,`${s}.wasm`));return await(await import(o)).default({skwasmSingleThreaded:!r.crossOriginIsolated||e.forceSingleThreadedSkwasm,instantiateWasm:u,locateFile:(p,l)=>{if(p.endsWith(".ww.js")){let y=c(t,p);return URL.createObjectURL(new Blob([`
"use strict";

let eventListener;
eventListener = (message) => {
    const pendingMessages = [];
    const data = message.data;
    data["instantiateWasm"] = (info,receiveInstance) => {
        const instance = new WebAssembly.Instance(data["wasm"], info);
        return receiveInstance(instance, data["wasm"])
    };
    import(data.js).then(async (skwasm) => {
        await skwasm.default(data);

        removeEventListener("message", eventListener);
        for (const message of pendingMessages) {
            dispatchEvent(message);
        }
    });
    removeEventListener("message", eventListener);
    eventListener = (message) => {

        pendingMessages.push(message);
    };

    addEventListener("message", eventListener);
};
addEventListener("message", eventListener);
`],{type:"application/javascript"}))}return url},mainScriptUrlOrBlob:a})};var b=class{async loadEntrypoint(e){let{serviceWorker:r,...t}=e||{},n=new g,s=new h;s.setTrustedTypesPolicy(n.policy),await s.loadServiceWorker(r).catch(o=>{console.warn("Exception while loading service worker:",o)});let a=new v;return a.setTrustedTypesPolicy(n.policy),this.didCreateEngineInitializer=a.didCreateEngineInitializer.bind(a),a.loadEntrypoint(t)}async load({serviceWorkerSettings:e,onEntrypointLoaded:r,nonce:t,config:n}={}){n??={};let s=_flutter.buildConfig;if(!s)throw"FlutterLoader.load requires _flutter.buildConfig to be set";let a=n.wasmAllowList?.[w.browserEngine]??C[w.browserEngine],o=d=>{switch(d){case"skwasm":return w.supportsWasmGC&&a;default:return!0}},u=(d,S)=>d.renderer==S,m=d=>d.compileTarget==="dart2wasm"&&!w.supportsWasmGC||n.renderer&&!u(d,n.renderer)?!1:o(d.renderer),p=s.builds.find(m);if(!p)throw"FlutterLoader could not find a build compatible with configuration and environment.";let l={};l.flutterTT=new g,e&&(l.serviceWorkerLoader=new h,l.serviceWorkerLoader.setTrustedTypesPolicy(l.flutterTT.policy),await l.serviceWorkerLoader.loadServiceWorker(e).catch(d=>{console.warn("Exception while loading service worker:",d)}));let y=U(n,s);p.renderer==="canvaskit"?l.canvasKit=W(l,n,w,y):p.renderer==="skwasm"&&(l.skwasm=P(l,n,w,y));let f=new v;return f.setTrustedTypesPolicy(l.flutterTT.policy),this.didCreateEngineInitializer=f.didCreateEngineInitializer.bind(f),f.load(p,l,n,t,r)}};window._flutter||(window._flutter={});window._flutter.loader||(window._flutter.loader=new b);})();
//# sourceMappingURL=flutter.js.map

if (!window._flutter) {
  window._flutter = {};
}
_flutter.buildConfig = {"engineRevision":"035316565ad77281a75305515e4682e6c4c6f7ca","builds":[{"compileTarget":"dart2wasm","renderer":"skwasm","mainWasmPath":"main.dart.wasm","jsSupportRuntimePath":"main.dart.mjs"},{"compileTarget":"dart2js","renderer":"canvaskit","mainJsPath":"main.dart.js"}],"useLocalCanvasKit":true};


const hcaBuildPaths = _flutter.buildConfig.builds
  .map((build) => build.mainJsPath)
  .filter(Boolean);
const hcaBuildPath = hcaBuildPaths[0] || 'main.dart.js';
const hcaFingerprintKey = 'hca.web.build-fingerprint';
const hcaBuildHashKey = 'hca.web.build-wasm-hash';
const hcaUseFastAssets = location.hostname === 'jiashulikecoding.github.io' &&
  !new URL(location.href).searchParams.has('hca_original');
// Replaced with the matching build's SHA-256 by split_web_wasm.py.
const hcaWasmHash = 'e6853bc4be6609c5b7f8e53ec375e486860e49cd66e3fb85e31a365b3067e603';
const hcaRendererHash = 'eab8f0df5027670550425a66f06bf537d99032a50b2a2fb176e3f82ef50cce3c';
const hcaFastAssetBase = 'https://cikqytooeaulbdltiyci.supabase.co/storage/v1/object/public/hca-web-assets/';
const hcaColdTest = new URL(location.href).searchParams.has('hca_cold');
const hcaStartupStart = Date.now();
function hcaMarkStartup(stage) {
  document.body.dataset.hcaStage = stage;
  document.body.dataset.hcaStageElapsed = String(Date.now() - hcaStartupStart);
  console.info('HCA startup', stage, document.body.dataset.hcaStageElapsed + 'ms');
}
let hcaLoadedFingerprint;
let hcaCheckingVersion = false;
let hcaUpdateVisible = false;

async function hcaRemoveLegacyServiceWorker() {
  if (!('serviceWorker' in navigator)) return false;
  try {
    const scope = new URL('.', document.baseURI).href;
    const registrations = await navigator.serviceWorker.getRegistrations();
    const legacy = registrations.filter((registration) =>
      registration.scope === scope &&
      (registration.active?.scriptURL || registration.waiting?.scriptURL || '')
        .includes('flutter_service_worker.js'));
    if (!legacy.length) return false;
    await Promise.all(legacy.map((registration) => registration.unregister()));

    // An existing page stays under its old worker until it navigates. The
    // one-time query forces that navigation to fetch the current HTML too.
    if (navigator.serviceWorker.controller?.scriptURL.includes('flutter_service_worker.js')) {
      const url = new URL(location.href);
      url.searchParams.set('hca_refresh', Date.now().toString());
      location.replace(url.href);
      return true;
    }
  } catch (_) {
    // Continue loading when service-worker APIs are unavailable or blocked.
  }
  return false;
}

async function hcaReadBuildFingerprint() {
  const url = new URL(hcaBuildPath, document.baseURI);
  url.searchParams.set('hca_check', Date.now().toString());
  try {
    const response = await fetch(url, {
      method: 'HEAD',
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const etag = response.headers.get('etag');
    const modified = response.headers.get('last-modified');
    const length = response.headers.get('content-length');
    return etag || (modified ? `${modified}:${length || ''}` : null);
  } catch (_) {
    return null;
  }
}

function hcaStoredFingerprint() {
  try {
    return window.localStorage.getItem(hcaFingerprintKey);
  } catch (_) {
    return null;
  }
}

function hcaReadStoredBuildHash() {
  try {
    return window.localStorage.getItem(hcaBuildHashKey);
  } catch (_) {
    return null;
  }
}

function hcaSaveFingerprint(fingerprint) {
  try {
    window.localStorage.setItem(hcaFingerprintKey, fingerprint);
  } catch (_) {
    // The app still loads when browser storage is unavailable.
  }
}

function hcaShowUpdateNotice() {
  if (hcaUpdateVisible) return;
  hcaUpdateVisible = true;
  const english = document.documentElement.lang.startsWith('en');
  const notice = document.createElement('div');
  notice.id = 'hca-update-notice';
  notice.setAttribute('role', 'alert');
  notice.style.cssText = 'position:fixed;z-index:2147483647;top:16px;left:50%;transform:translateX(-50%);width:min(540px,calc(100% - 32px));box-sizing:border-box;display:flex;align-items:center;gap:14px;padding:14px 16px;background:#19171e;color:white;border:1px solid #4e4a58;border-radius:16px;box-shadow:0 12px 34px #19171e40;font:14px -apple-system,BlinkMacSystemFont,system-ui,"PingFang SC","Microsoft YaHei",sans-serif;';
  const message = document.createElement('span');
  message.style.cssText = 'flex:1;line-height:1.45;';
  message.textContent = english
    ? 'A new version is ready. Refresh to see the latest workspace.'
    : '网页已有新版本，刷新后即可查看最新工作台。';
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = english ? 'Refresh now' : '立即刷新';
  button.style.cssText = 'flex:none;border:0;border-radius:10px;background:#f4f0ff;color:#211f31;padding:9px 14px;font:inherit;font-weight:600;cursor:pointer;';
  button.addEventListener('click', () => {
    const url = new URL(location.href);
    url.searchParams.set('hca_refresh', Date.now().toString());
    location.replace(url.href);
  });
  notice.append(message, button);
  document.body.append(notice);
}

async function hcaCheckForUpdate() {
  if (hcaCheckingVersion || hcaUpdateVisible || !hcaLoadedFingerprint) return;
  hcaCheckingVersion = true;
  try {
    const latest = await hcaReadBuildFingerprint();
    if (!latest) return;
    if (hcaLoadedFingerprint === 'unverified') {
      // The first visit has no known build to compare with. The script was
      // fetched from this page's URL, so remember its identity for next time.
      hcaLoadedFingerprint = latest;
      hcaSaveFingerprint(latest);
      return;
    }
    if (latest !== hcaLoadedFingerprint) {
      // Prepare the changed icon subset before offering a refresh. Neither
      // this request nor the version check delays the first workspace frame.
      try {
        await fetch(new URL('assets/fonts/MaterialIcons-Regular.otf', document.baseURI), {
          cache: 'reload',
        });
      } catch (_) {
        // The new page can still retry the icon request when it opens.
      }
      hcaSaveFingerprint(latest);
      hcaShowUpdateNotice();
    }
  } finally {
    hcaCheckingVersion = false;
  }
}

function hcaWatchForUpdates() {
  window.setInterval(() => {
    if (document.visibilityState === 'visible') void hcaCheckForUpdate();
  }, 30000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void hcaCheckForUpdate();
  });
  window.addEventListener('focus', () => void hcaCheckForUpdate());
  window.addEventListener('pageshow', () => void hcaCheckForUpdate());
}

async function hcaPrepareFastWasm(wasmBuild) {
  if (!hcaUseFastAssets || !wasmBuild || !/^[0-9a-f]{64}$/.test(hcaWasmHash)) return;
  const name = `main.dart.${hcaWasmHash.slice(0, 12)}.wasm`;
  const rawUrl = hcaFastAssetBase + name;
  if (typeof DecompressionStream !== 'function' || !crypto?.subtle) {
    wasmBuild.mainWasmPath = rawUrl;
    return;
  }
  try {
    const response = await fetch(rawUrl + '.gz', {
      cache: hcaColdTest ? 'reload' : 'default',
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok || !response.body) throw new Error('Compressed Wasm unavailable');
    const decompressed = response.body.pipeThrough(new DecompressionStream('gzip'));
    const wasm = await new Response(decompressed).arrayBuffer();
    const digest = [...new Uint8Array(await crypto.subtle.digest('SHA-256', wasm))]
      .map((byte) => byte.toString(16).padStart(2, '0')).join('');
    if (digest !== hcaWasmHash) throw new Error('Compressed Wasm checksum mismatch');
    wasmBuild.mainWasmPath = URL.createObjectURL(
      new Blob([wasm], {type: 'application/wasm'}));
  } catch (error) {
    console.warn('HCA compressed Wasm unavailable; using uncompressed asset', error);
    wasmBuild.mainWasmPath = rawUrl;
  }
}

function hcaInstallFastRenderer(officialCanvasKit) {
  if (!hcaUseFastAssets || !/^[0-9a-f]{64}$/.test(hcaRendererHash) ||
      typeof DecompressionStream !== 'function' || !crypto?.subtle) return;
  const rendererUrl = new URL('skwasm.wasm', officialCanvasKit).href;
  const nativeFetch = window.fetch.bind(window);
  const compressedUrl = hcaFastAssetBase +
    `skwasm.${hcaRendererHash.slice(0, 12)}.wasm.gz`;
  const rendererBytes = nativeFetch(compressedUrl, {
    cache: hcaColdTest ? 'reload' : 'default',
    signal: AbortSignal.timeout(30000),
  })
    .then(async (response) => {
      if (!response.ok || !response.body) throw new Error('Compressed renderer unavailable');
      const stream = response.body.pipeThrough(new DecompressionStream('gzip'));
      const wasm = await new Response(stream).arrayBuffer();
      const digest = [...new Uint8Array(await crypto.subtle.digest('SHA-256', wasm))]
        .map((byte) => byte.toString(16).padStart(2, '0')).join('');
      if (digest !== hcaRendererHash) throw new Error('Renderer checksum mismatch');
      hcaMarkStartup('renderer-binary-ready');
      return wasm;
    });
  window.fetch = (input, init) => {
    const url = typeof input === 'string' ? input : input?.url;
    if (url !== rendererUrl) return nativeFetch(input, init);
    return rendererBytes.then(
      (wasm) => new Response(wasm, {headers: {'Content-Type': 'application/wasm'}}),
      (error) => {
        console.warn('HCA compressed renderer unavailable; using official renderer', error);
        return nativeFetch(input, init);
      },
    );
  };
}

async function loadFlutterApp() {
  hcaMarkStartup('start');
  if (await hcaRemoveLegacyServiceWorker()) return;
  hcaMarkStartup('service-worker-checked');
  // Start the app immediately. A network HEAD request can take several
  // seconds on Pages and must not block the first workspace frame.
  const currentBuildHash = /^[0-9a-f]{64}$/.test(hcaWasmHash) ? hcaWasmHash : null;
  const buildChangedSinceLastPage = currentBuildHash &&
    hcaReadStoredBuildHash() !== currentBuildHash;
  hcaLoadedFingerprint = buildChangedSinceLastPage ? 'unverified' :
    (hcaStoredFingerprint() || 'unverified');
  if (buildChangedSinceLastPage) {
    try {
      window.localStorage.setItem(hcaBuildHashKey, currentBuildHash);
    } catch (_) {
      // Browser storage is optional for loading the app.
    }
  }
  const hcaAssetVersion = hcaColdTest ? String(Date.now()) :
    (buildChangedSinceLastPage ? currentBuildHash : hcaLoadedFingerprint);

  // Flutter's pubspec version does not change for every web build. Use the
  // actual compiled entrypoint identity so a new build gets a new asset URL.
  for (const build of _flutter.buildConfig.builds) {
    for (const key of ['mainJsPath', 'mainWasmPath', 'jsSupportRuntimePath']) {
      if (!build[key]) continue;
      const url = new URL(build[key], document.baseURI);
      url.searchParams.set('v', hcaAssetVersion);
      build[key] = url.href;
    }
  }

  const officialCanvasKit = `https://www.gstatic.com/flutter-canvaskit/${_flutter.buildConfig.engineRevision}/`;
  hcaInstallFastRenderer(officialCanvasKit);
  const wasmBuild = _flutter.buildConfig.builds.find((build) => build.mainWasmPath);
  // Pages remains the site origin. Supabase serves only this public,
  // content-addressed application binary over its faster asset route.
  await hcaPrepareFastWasm(wasmBuild);
  hcaMarkStartup('app-binary-ready');

  hcaMarkStartup('loader-start');
  await _flutter.loader.load({
    config: {
      canvasKitBaseUrl: hcaUseFastAssets
        ? officialCanvasKit
        : new URL('canvaskit/', document.baseURI).toString(),
    },
    onEntrypointLoaded: async (engineInitializer) => {
      hcaMarkStartup('entrypoint-ready');
      const appRunner = await engineInitializer.initializeEngine();
      hcaMarkStartup('engine-ready');
      // Wait for visible content before doing any network revalidation.
      window.addEventListener('flutter-first-frame', () => {
        hcaMarkStartup('first-frame');
        hcaWatchForUpdates();
        void hcaCheckForUpdate();
      }, {once: true});
      await appRunner.runApp();
    },
  });
}

void loadFlutterApp().catch((error) => {
  console.error('HCA workspace failed to start', error);
  window.hcaShowLoadingProblem?.(true);
});

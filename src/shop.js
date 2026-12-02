import { restaurant } from './restaurant.js';
import { asset } from './markup.js';

async function fetchGlb(url, signal) {
  const response = await fetch(url, { signal });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Model download failed');

  const bytes = await response.arrayBuffer();
  // Some static hosts respond with HTML for a missing model.
  if (bytes.byteLength < 12 || new DataView(bytes).getUint32(0, true) !== 0x46546c67) return null;
  return bytes;
}

export function connectShop(section, t, language) {
  const open = section.querySelector('#view-model');
  const fallback = section.querySelector('#shop-fallback');
  const stage = section.querySelector('#viewer-stage');
  const controls = section.querySelector('#viewer-controls');
  const status = section.querySelector('#shop-status');
  const reset = section.querySelector('#reset-view');
  let initialCamera;

  open.addEventListener('click', async () => {
    if (open.getAttribute('aria-disabled') === 'true') return;
    const restoreFocus = document.activeElement === open;
    open.setAttribute('aria-disabled', 'true');
    status.textContent = t.loading;
    let viewer;
    let modelUrl;
    const request = new AbortController();
    const timer = setTimeout(() => fail(), 45000);
    const release = () => {
      if (modelUrl) URL.revokeObjectURL(modelUrl);
      modelUrl = undefined;
    };
    const fail = (message = t.modelFailed) => {
      clearTimeout(timer);
      request.abort();
      release();
      const hadFocus = document.activeElement === reset || document.activeElement === viewer;
      stage.hidden = true;
      controls.hidden = true;
      fallback.hidden = false;
      open.hidden = false;
      open.removeAttribute('aria-disabled');
      if (hadFocus) open.focus();
      viewer?.remove();
      status.textContent = message;
    };

    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) {
        fail(t.modelUnsupported);
        return;
      }
      const source = restaurant.model.startsWith('data:') ? restaurant.model : asset(restaurant.model);
      const bytes = await fetchGlb(source, request.signal);
      if (!bytes) {
        fail(t.coming);
        return;
      }
      await import('@google/model-viewer');
      if (!section.isConnected || request.signal.aborted) {
        clearTimeout(timer);
        return;
      }

      viewer = document.createElement('model-viewer');
      viewer.setAttribute('alt', t.storefront);
      viewer.setAttribute('aria-describedby', 'viewer-help');
      viewer.setAttribute('camera-controls', '');
      viewer.setAttribute('touch-action', 'pan-y');
      viewer.setAttribute('interaction-prompt', 'none');
      viewer.setAttribute('shadow-intensity', '0.6');
      viewer.setAttribute('shadow-softness', '0.85');
      viewer.setAttribute('camera-orbit', '12deg 77deg 84%');
      viewer.setAttribute('field-of-view', '32deg');
      viewer.setAttribute('loading', 'eager');
      viewer.a11y = t.modelA11y ?? { 'interaction-prompt': t.modelKeys };

      // Keep the pan marker from intercepting a drag that starts at the centre.
      const panMarker = document.createElement('span');
      panMarker.slot = 'pan-target';
      panMarker.className = 'pan-marker';
      viewer.append(panMarker);

      for (const hotspot of restaurant.hotspots) {
        const marker = document.createElement('span');
        marker.className = 'hotspot';
        marker.slot = `hotspot-${hotspot.id}`;
        marker.dataset.position = hotspot.position;
        marker.dataset.normal = hotspot.normal;
        marker.textContent = hotspot.label[language] || hotspot.label.en;
        viewer.append(marker);
      }

      viewer.addEventListener('error', (event) => {
        fail(event.detail?.type === 'webglcontextlost' ? t.modelUnsupported : t.modelFailed);
      }, { once: true });
      viewer.addEventListener('load', () => {
        clearTimeout(timer);
        release();
        if (!viewer.isConnected) return;
        initialCamera = {
          cameraOrbit: viewer.getCameraOrbit().toString(),
          cameraTarget: viewer.getCameraTarget().toString(),
          fieldOfView: `${viewer.getFieldOfView()}deg`,
        };
        fallback.hidden = true;
        controls.hidden = false;
        if (restoreFocus && document.activeElement === open) reset.focus({ preventScroll: true });
        open.hidden = true;
        status.textContent = restaurant.modelNote?.[language] || restaurant.modelNote?.en || '';
      }, { once: true });

      stage.hidden = false;
      stage.append(viewer);
      // Reuse the verified response so the browser downloads the GLB only once.
      modelUrl = URL.createObjectURL(new Blob([bytes], { type: 'model/gltf-binary' }));
      viewer.src = modelUrl;
    } catch {
      fail();
    }
  });
  reset.addEventListener('click', () => {
    const viewer = stage.querySelector('model-viewer');
    if (!viewer || !initialCamera) return;
    // User interaction changes the live camera without changing these properties.
    for (const [property, value] of Object.entries(initialCamera)) {
      if (viewer[property] === value) viewer.requestUpdate(property, null);
      else viewer[property] = value;
    }
    viewer.jumpCameraToGoal();
  });
}

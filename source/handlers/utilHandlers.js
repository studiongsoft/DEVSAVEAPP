/* ============================================
   HANDLERS – Utility / Misc
   ============================================ */

function startVoiceSearch() {
  showToast('🎙️ Voice search activated');
}

function enableLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      () => { showToast('📍 Location enabled!'); navigate('search'); },
      () => { showToast('❌ Could not enable location. Search by city instead.'); }
    );
  } else {
    showToast('Location not supported on this device');
  }
}

export const GA_MEASUREMENT_ID = 'G-WEE7MHETH1';

const CONSENT_KEY = 'sabinafdc_ga_consent';

function getStoredConsent() {
  if (typeof window === 'undefined') return null;

  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

function getGtag() {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return null;
  }

  return window.gtag;
}

function updateGoogleConsent(value) {
  const gtag = getGtag();
  if (!gtag) return;

  gtag('consent', 'update', {
    analytics_storage: value,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
}

export function hasAnalyticsConsent() {
  return getStoredConsent() === 'granted';
}

export function getAnalyticsConsentStatus() {
  return getStoredConsent();
}

export function initAnalyticsConsent() {
  const storedConsent = getStoredConsent();
  if (storedConsent === 'granted' || storedConsent === 'denied') {
    updateGoogleConsent(storedConsent);
  }
}

export function setAnalyticsConsent(granted, options = {}) {
  const value = granted ? 'granted' : 'denied';

  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Consent mode still applies for the current session if storage is blocked.
  }

  updateGoogleConsent(value);

  if (granted && options.trackCurrentPage) {
    trackPageView();
  }
}

export function trackPageView() {
  if (!hasAnalyticsConsent()) return;

  const gtag = getGtag();
  if (!gtag) return;

  gtag('config', GA_MEASUREMENT_ID, {
    page_path: `${window.location.pathname}${window.location.hash}`,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(action, params = {}) {
  if (!hasAnalyticsConsent()) return;

  const gtag = getGtag();
  if (!gtag) return;

  gtag('event', action, {
    event_category: 'engagement',
    ...params,
  });
}

export function trackContactClick(source) {
  trackEvent('contact_click', { click_source: source });
}

export function trackRequestQuoteClick(source) {
  trackEvent('request_quote_click', { click_source: source });
}

export function trackContactFormSubmit(params = {}) {
  trackEvent('contact_form_submit', params);
}

export function trackServicesTransportClick(source) {
  trackEvent('services_transport_click', { click_source: source });
}

export function trackEmailClick(source) {
  trackEvent('email_click', { click_source: source });
}

/* ============================================
   DATA – Offers
   ============================================ */

const OFFERS = [
  {
    id: 'o1',
    store: 'Zara | Azrieli Mall',
    discount: '20%',
    discountType: 'Discount',
    discountLabel: 'OFF',
    validUntil: '30.6.26',
    status: 'new',
    brand: 'ZARA',
    storeName: 'Azrieli Mall',
  },
  {
    id: 'o2',
    store: 'H&M | Azrieli Mall',
    discount: '10%',
    discountType: 'Discount',
    discountLabel: 'OFF',
    validUntil: '30.6.26',
    status: 'used',
    brand: 'H&M',
    storeName: 'Azrieli Mall',
  },
];

function normalizeOfferBrand(value) {
  return String(value || '').trim().toLowerCase();
}

function getProductOffers(product, store = null) {
  if (!product) return [];

  const productBrand = normalizeOfferBrand(product.brand);
  return OFFERS.filter(offer => {
    const sameBrand = normalizeOfferBrand(offer.brand) === productBrand;
    if (!sameBrand) return false;

    if (!store) return true;

    const offerStore = String(offer.storeName || offer.store || '').toLowerCase();
    const selectedStore = String(store.name || '').toLowerCase();
    return !offerStore || !selectedStore || offerStore.includes(selectedStore);
  });
}

function getPrimaryProductOffer(product, store = null) {
  return getProductOffers(product, store)[0] || null;
}

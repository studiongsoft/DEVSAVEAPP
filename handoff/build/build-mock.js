#!/usr/bin/env node
/**
 * Builds handoff/mock.json from prototype data/*.js (trusted local sources).
 */
'use strict';

const fs = require('fs');
const path = require('path');

const protoRoot = path.resolve(__dirname, '../../prototype');
const outPath = path.resolve(__dirname, '../mock.json');

function loadConst(filePath, returnExpr) {
  const src = fs.readFileSync(filePath, 'utf8');
  return new Function(`${src}\nreturn ${returnExpr};`)();
}

const products = loadConst(path.join(protoRoot, 'data/products.js'), 'PRODUCTS');
const stores = loadConst(path.join(protoRoot, 'data/stores.js'), 'STORE_LIST');
const offers = loadConst(path.join(protoRoot, 'data/offers.js'), 'OFFERS');

const mock = {
  $comment:
    'Canonical mock for dev handoff. Entity arrays hold domain objects; pages.* holds page-level state and id references.',

  products,
  offers,
  stores,

  pages: {
    search: {
      title: 'Search',
      searchQuery: '',
      locationMode: 'current',
      locationLabel: 'Tel Aviv',
      address: '',
      radiusKm: 5,
      quickCategoriesExpanded: false,
      selectedCategories: [],
      recentSearches: ['Black midi dress', 'Nike sneakers', 'Leather tote bag'],
    },
    results: {
      query: 'Midi dress',
      viewMode: 'list',
      sort: 'best',
      productIds: ['p1', 'p2', 'p3', 'p4', 'p5'],
    },
    productDetails: {
      productId: 'p1',
      selectedSize: 'M',
      selectedColor: '#1A1A1E',
    },
    cart: {
      lineIds: [{ lineId: 'line-1', productId: 'p1', size: 'M', color: '#1A1A1E' }],
    },
    login: {
      title: 'Sign in',
    },
    signup: {
      step: 1,
    },
    chooseStore: {
      productId: 'p1',
      storeIds: ['s1', 's2', 's3'],
    },
    pending: {
      productId: 'p1',
      storeId: 's1',
    },
    confirmed: {
      productId: 'p1',
      storeId: 's1',
      pickupCode: 'SAVE-48291',
      minutesRemaining: 14,
    },
    pickup: {
      productId: 'p1',
      storeId: 's1',
      pickupCode: 'SAVE-48291',
    },
    rejected: {
      productId: 'p1',
    },
    expired: {
      productId: 'p1',
    },
    noResults: {
      query: 'zzle foobar',
    },
    locationDenied: {},

    noConnection: {
      title: 'No connection',
      subtitle: 'Check your internet and try again.',
    },
  },
};

fs.writeFileSync(outPath, JSON.stringify(mock, null, 2) + '\n');
console.log('Wrote', outPath);

/* ============================================
   UTILS – App Icons
   ============================================ */

const iconAssetBase = 'assets/icons/vuesax/linear/';

const iconAssetMap = {
  search: 'search-normal.svg',
  mic: 'message-text.svg',
  location: 'tag.svg',
  back: 'arrow-left.svg',
  menu: 'menu.svg',
  heart: 'ticket-star.svg',
  heartFilled: 'ticket-star.svg',
  check: 'tick-circle.svg',
  clock: 'ticket-expired.svg',
  xmark: 'close-circle.svg',
  navigate: 'export.svg',
  store: 'reserve.svg',
  tag: 'tag.svg',
  exclamation: 'danger.svg',
  star: 'verify.svg',
  buttonStore: 'Store icon.svg',
  buttonHeart: 'heart.svg',
  copy: 'receipt-add.svg',
  user: 'user.svg',
  profile: 'profile.svg',
  createUser: 'user-add.svg',
  updateProfile: 'user-edit.svg',
  favorites: 'ticket-star.svg',
  /** Cart drawer / empty / demo nav — reserve (store hold) */
  cart: 'reserve.svg',
  /** Header cart — Figma MVP Header uses direct-normal glyph in brand color */
  headerCart: 'direct-normal.svg',
  filter: 'Filter Icon.svg',
  add: 'vuesax/linear/add.svg',
  offer: 'ticket-discount.svg',
  coupon: 'receipt-discount.svg',
  receipt: 'receipt-text.svg',
  category: 'tag-2.svg',
  dress: 'tag.svg',
  top: 'profile.svg',
  shoes: 'export-2.svg',
  bag: 'reserve.svg',
  jacket: 'profile-2user.svg',
  skirt: 'tag-user.svg',
  jeans: 'receipt-text.svg',
  accessories: 'ticket-discount.svg',
  pending: 'ticket-expired.svg',
  confirmed: 'verify.svg',
  expired: 'ticket-expired.svg',
  rejected: 'close-circle.svg',
  locationDenied: 'tag-cross.svg',
};

function renderIcon(name, className = 'app-icon') {
  const fileName = iconAssetMap[name] || iconAssetMap.category;
  return `<img class="${className}" src="${iconAssetBase}${fileName}" alt="" aria-hidden="true">`;
}

const icons = Object.keys(iconAssetMap).reduce((acc, name) => {
  acc[name] = renderIcon(name);
  return acc;
}, {});

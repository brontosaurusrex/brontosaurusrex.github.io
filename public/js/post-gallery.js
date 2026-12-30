import PhotoSwipeLightbox from './photoswipe-5.4.4/photoswipe-lightbox.esm.min.js';

const gallery = new PhotoSwipeLightbox({
  gallery: '.post',
  children: 'a[data-pswp-width][data-pswp-height]',
  pswpModule: () => import('./photoswipe-5.4.4/photoswipe.esm.min.js')
});
gallery.init();

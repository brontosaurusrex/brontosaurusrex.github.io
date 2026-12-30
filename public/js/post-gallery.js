import PhotoSwipeLightbox from './photoswipe-5.4.4/photoswipe-lightbox.esm.min.js';

const imagePath = /\.(avif|bmp|gif|jpe?g|jfif|png|svg|webp|jxl)$/i;

for (const post of document.querySelectorAll('.post')) {
  const images = [...post.querySelectorAll('img[src]')].filter(img => {
    if (img.closest('button, [data-no-gallery], a[download]')) return false;
    const link = img.closest('a');
    // Keep links to articles, videos and other destinations working normally.
    return !link || (link.href && (link.dataset.pswpSrc || imagePath.test(link.pathname)));
  });
  if (images.length < 2) continue;

  for (const img of images) {
    let link = img.closest('a');
    if (!link) {
      const node = img.closest('picture') || img;
      link = document.createElement('a');
      link.href = img.currentSrc || img.src;
      node.before(link);
      link.append(node);
    }
    link.classList.add('gallery-image');
  }

  const gallery = new PhotoSwipeLightbox({
    gallery: post,
    children: 'a.gallery-image',
    pswpModule: () => import('./photoswipe-5.4.4/photoswipe.esm.min.js')
  });

  // Use thumbnail dimensions until the full image loads, including on older
  // posts without dimension metadata. Avoid downloading an entire gallery.
  gallery.addFilter('domItemData', (data, element) => {
    const img = element.querySelector('img');
    data.width ||= img.naturalWidth || img.width || 1024;
    data.height ||= img.naturalHeight || img.height || 768;
    return data;
  });

  function fitOriginal({ slide }) {
    const content = slide.content;
    const img = content.element;
    if (!img?.naturalWidth || (slide.width === img.naturalWidth && slide.height === img.naturalHeight)) return;
    slide.width = content.width = img.naturalWidth;
    slide.height = content.height = img.naturalHeight;
    slide.resize();
  }

  gallery.on('loadComplete', fitOriginal);
  gallery.on('slideActivate', fitOriginal);
  gallery.init();
}

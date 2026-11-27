/**
 * =====================================================
 *  KONFIGURASI FOTO & VIDEO GALERI
 * =====================================================
 *  Cara nambahin foto/video:
 *  1. Taruh file foto/video ke dalam folder  photos/
 *  2. Tambahin entry baru di array GALLERY_ITEMS di bawah ini
 *  3. Refresh browser, selesai! 🎉
 *
 *  Format setiap item:
 *  {
 *    type: 'image',          // 'image' untuk foto, 'video' untuk video
 *    src:  'photos/xxx.jpg', // nama file (harus ada di folder photos/)
 *    caption: 'Keterangan'   // keterangan foto (opsional, boleh dihapus)
 *  }
 * =====================================================
 */

const GALLERY_ITEMS = [
  {
    type: 'image',
    src: 'photos/Screenshot 2026-11-27 104927.png',
  },
  {
    type: 'image',
    src: 'photos/Screenshot 2026-11-27 104900.png',
  },
  {
    type: 'image',
    src: 'photos/Screenshot 2026-11-27 105156.png',
  },
  {
    type: 'image',
    src: 'photos/Screenshot 2026-11-27 105229.png',
  },
  {
    type: 'image',
    src: 'photos/Screenshot 2026-11-27 105336.png',
  },
];

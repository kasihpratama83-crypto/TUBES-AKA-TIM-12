// ===== Merge Sort (dipakai aplikasi web dan pengujian) =====
let jumlahPerbandingan = 0;

// Menggabungkan src[kiri..tengah) dan src[tengah..kanan) ke dst
function merge(src, dst, kiri, tengah, kanan, key) {
  let i = kiri, j = tengah, k = kiri;
  while (i < tengah && j < kanan) {
    jumlahPerbandingan++;
    if (src[i][key] <= src[j][key]) dst[k++] = src[i++];  // <= menjaga kestabilan
    else dst[k++] = src[j++];
  }
  while (i < tengah) dst[k++] = src[i++];
  while (j < kanan) dst[k++] = src[j++];
}

// Versi rekursif (top-down): T(n) = 2T(n/2) + O(n)
function mergeSortRekursif(data, key) {
  const a = data.slice(), buf = data.slice();
  function sort(kiri, kanan) {
    if (kanan - kiri <= 1) return;               // basis
    const tengah = (kiri + kanan) >> 1;
    sort(kiri, tengah);
    sort(tengah, kanan);
    merge(a, buf, kiri, tengah, kanan, key);
    for (let i = kiri; i < kanan; i++) a[i] = buf[i];
  }
  sort(0, a.length);
  return a;
}

// Versi iteratif (bottom-up): lebar run 1, 2, 4, 8, ...
function mergeSortIteratif(data, key) {
  let src = data.slice(), dst = data.slice();
  const n = src.length;
  for (let lebar = 1; lebar < n; lebar *= 2) {
    for (let kiri = 0; kiri < n; kiri += 2 * lebar) {
      const tengah = Math.min(kiri + lebar, n);
      const kanan = Math.min(kiri + 2 * lebar, n);
      merge(src, dst, kiri, tengah, kanan, key);
    }
    [src, dst] = [dst, src];
  }
  return src;
}
const byKey=(f,d,key,s=1)=>f(d.map(r=>({v:s*(key<0?r:r[key]),r})),'v').map(o=>o.r);

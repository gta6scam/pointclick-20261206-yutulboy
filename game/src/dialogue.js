// dialogue.js — every line the keeper speaks. The gull remembers the fish
// from this morning, and the keeper's lines change once the player acts.
export const COVER_LINE = 'Camar itu sudah kuberi ikan pagi tadi — ia menunjuk ke barat, ke arah badai.';
export const WIN_LINE = 'Cahaya menembus badai — kapal-kapal akan pulang. Malam terakhirku… selesai.';

export const LINES = {
  cover: COVER_LINE,
  lensEmpty: 'Lampunya kosong dan dingin. Pilih kaleng minyak dulu, lalu klik lensa.',
  lensNoWick: 'Minyak sudah mengalir, tapi tak ada sumbu. Petunjuknya pasti di buku log.',
  lensNoGull: 'Sumbu terpasang. Tapi ke arah mana lensa harus diputar? Camar itu tahu.',
  logbookFirst: 'Halaman robek: “Sumbu linen di laci — pasang sebelum minyak naik.” Sumbu siap dipakai.',
  logbookAgain: 'Buku log: tiga puluh tahun badai, dan malam ini yang terakhir. Sumbu sudah kupasang.',
  gullFirst: 'Camar itu sudah kuberi ikan pagi tadi — ia menunjuk ke barat, ke arah badai.',
  gullAgain: 'Ia masih ingat ikannya — paruhnya ke barat, tak pernah salah. Putar lensa ke barat!',
  oilHint: 'Kaleng minyak kosong. Klik lensa untuk mengisinya.',
  wickHint: 'Sumbu linen siap. Klik lensa untuk memasangnya.',
  oilDone: 'Minyak mengalir… lampu mulai hangat. Sekarang sumbunya.',
  wickDone: 'Sumbu terpasang rapat. Tinggal arahnya — tanya camar itu.',
  win: WIN_LINE,
  idle: 'Badai makin kencang. Lampu harus menyala sebelum fajar.',
};

export function speakerFor(state) {
  return state.won ? 'Penjaga — fajar' : 'Penjaga';
}

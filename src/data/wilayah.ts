/*
 * Data peta Kalurahan Purwobinangun.
 *
 * mapPoints: titik yang terverifikasi, dari situs resmi (official) atau OpenStreetMap (OSM).
 * Batas padukuhan belum tersedia di sumber mana pun, jadi tidak digambar.
 */

export type MapPointKind = "kantor" | "wisata" | "peternakan" | "pasar" | "embung" | "padukuhan";

export interface MapPoint {
  id: string;
  name: string;
  kind: MapPointKind;
  lat: number;
  lng: number;
  note: string;
}

export const mapPoints: MapPoint[] = [
  { id: "kantor", name: "Kantor Kalurahan Purwobinangun", kind: "kantor", lat: -7.649142, lng: 110.392261, note: "Jl. Pakem–Turi KM 4, Watuadeg. Layanan warga dan Lapak Desa." }, // official
  { id: "turgo", name: "Bukit Turgo", kind: "wisata", lat: -7.58367, lng: 110.42324, note: "Puncak di batas utara kalurahan, panorama Gunung Merapi dan matahari terbit." }, // OSM
  { id: "watuadeg", name: "Padukuhan Watuadeg", kind: "padukuhan", lat: -7.65212, lng: 110.39352, note: "Padukuhan tempat kantor kalurahan berada." }, // OSM
  { id: "pasar-ngepring", name: "Pasar Ngepring", kind: "pasar", lat: -7.6146, lng: 110.40789, note: "Pasar warga di Padukuhan Ngepring." }, // OSM
  { id: "ternak-ngepring", name: "Kelompok Ternak Ngepring", kind: "peternakan", lat: -7.61158, lng: 110.40962, note: "Kelompok ternak warga Ngepring." }, // OSM
  { id: "ternak-wringin", name: "Kelompok Ternak Wringin", kind: "peternakan", lat: -7.64438, lng: 110.39694, note: "Kelompok ternak warga Wringin." }, // OSM
  { id: "ternak-gatep", name: "Kelompok Ternak Gatep", kind: "peternakan", lat: -7.66231, lng: 110.38656, note: "Kelompok ternak warga Gatep." }, // OSM
  { id: "embung-kemiri", name: "Embung Kemiri", kind: "embung", lat: -7.62293, lng: 110.40839, note: "Embung penampung air untuk pertanian." }, // OSM
  { id: "embung-karanggeneng", name: "Embung Karanggeneng", kind: "embung", lat: -7.66264, lng: 110.38256, note: "Embung penampung air untuk pertanian." }, // OSM
];

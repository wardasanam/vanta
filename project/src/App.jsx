import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Search,
  ShoppingBag,
  Heart,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  Plus,
  Minus,
  Trash2,
  Check,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';

// ============================================================================
// 12 DISTINCT LUXURY SNEAKER MODELS WITH LIVE 3D ALTERNATE COLORWAYS
// ============================================================================
const SNEAKERS = [
  {
    id: 'rift-08',
    name: 'RIFT',
    series: '08',
    fullName: 'RIFT 08',
    collection: 'SERIES 01 · TECHNICAL TRAIL',
    category: 'Trail',
    price: 320,
    description:
      'Engineered technical trail silhouette featuring high-tensile knit mesh, reinforced brushed suede mudguards, and an aggressive obsidian lugged sole built for all-terrain precision.',
    materials: ['High-Tensile Knit Mesh', 'Brushed Suede Overlays', 'Molded TPU Cage', 'Obsidian Lugged Rubber'],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colorways: [
      {
        name: 'Olive Moss / Volt',
        swatches: ['#4b5d2a', '#c8f028', '#141518'],
        palette: { upper: '#4b5d2a', accent: '#c8f028', sole: '#141518', midsole: '#24272c', laces: '#1e2217', lining: '#c8f028' },
      },
      {
        name: 'Slate Carbon / Ember',
        swatches: ['#2b2e36', '#ff5a00', '#121316'],
        palette: { upper: '#2b2e36', accent: '#ff5a00', sole: '#121316', midsole: '#1f2228', laces: '#17191d', lining: '#ff5a00' },
      },
      {
        name: 'Chalk Stone / Espresso',
        swatches: ['#dcd5c9', '#4a3a30', '#1e1a18'],
        palette: { upper: '#dcd5c9', accent: '#4a3a30', sole: '#1e1a18', midsole: '#ece6dc', laces: '#3b2e26', lining: '#4a3a30' },
      },
    ],
  },
  {
    id: 'verge-10',
    name: 'VERGE',
    series: '10',
    fullName: 'VERGE 10',
    collection: 'SERIES 02 · HERITAGE RUNNER',
    category: 'Retro',
    price: 295,
    description:
      'Sculpted heritage runner pairing supple Italian sage suede overlays with breathable chalk mesh and a raw vulcanized gum tread.',
    materials: ['Italian Suede', 'Breathable Chalk Mesh', 'Full-Grain Leather Trim', 'Raw Gum Outsole'],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colorways: [
      {
        name: 'Sage Mint / Gum',
        swatches: ['#7ca893', '#e2dfd7', '#a87243'],
        palette: { upper: '#7ca893', accent: '#e2dfd7', sole: '#a87243', midsole: '#eceae4', laces: '#f0eee8', lining: '#5b8270' },
      },
      {
        name: 'Sandstone / Bone',
        swatches: ['#c2ad91', '#efeae0', '#8c6239'],
        palette: { upper: '#c2ad91', accent: '#efeae0', sole: '#8c6239', midsole: '#f2eee6', laces: '#f5f2eb', lining: '#6e5e4b' },
      },
      {
        name: 'Midnight Navy / Chalk',
        swatches: ['#1d2b45', '#d9d9de', '#9e6b3b'],
        palette: { upper: '#1d2b45', accent: '#d9d9de', sole: '#9e6b3b', midsole: '#ececef', laces: '#f0f0f2', lining: '#141e30' },
      },
    ],
  },
  {
    id: 'stride-04',
    name: 'STRIDE',
    series: '04',
    fullName: 'STRIDE 04',
    collection: 'SERIES 01 · ARCHITECTURAL MINIMAL',
    category: 'Minimal',
    price: 310,
    description:
      'Architectural monochrome luxury built from tonal bone leather, micro-perforated quarters, and a dual-density sculpted ivory chassis.',
    materials: ['Full-Grain Calfskin', 'Tonal Micro-Suede', 'Waxed Cotton Laces', 'Dual-Density EVA'],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colorways: [
      {
        name: 'Bone Cream / Ivory',
        swatches: ['#e4dfd0', '#cfc5b0', '#f2efe6'],
        palette: { upper: '#e4dfd0', accent: '#cfc5b0', sole: '#d8d0bf', midsole: '#f2efe6', laces: '#f5f3ec', lining: '#bfb5a0' },
      },
      {
        name: 'Triple Obsidian',
        swatches: ['#17181c', '#2b2d34', '#0d0e11'],
        palette: { upper: '#17181c', accent: '#2b2d34', sole: '#0d0e11', midsole: '#141519', laces: '#111216', lining: '#24262c' },
      },
      {
        name: 'Warm Taupe / Cream',
        swatches: ['#9a8b7c', '#dfd7cc', '#6b5e52'],
        palette: { upper: '#9a8b7c', accent: '#dfd7cc', sole: '#6b5e52', midsole: '#e8e2d8', laces: '#ece7de', lining: '#5e5247' },
      },
    ],
  },
  {
    id: 'apex-02',
    name: 'APEX',
    series: '02',
    fullName: 'APEX 02',
    collection: 'SERIES 02 · AERO LAB',
    category: 'Minimal',
    price: 285,
    description:
      'Featherweight aerodynamic profile finished in cool glacier tones with frosted mist overlays and an icy translucent traction unit.',
    materials: ['Monofilament Mesh', 'Frosted Nubuck', '3M Reflective Trim', 'Ice Rubber Compound'],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colorways: [
      {
        name: 'Glacier Ice / Mist',
        swatches: ['#b5cdd7', '#8798a3', '#e4edf1'],
        palette: { upper: '#b5cdd7', accent: '#8798a3', sole: '#cadbe3', midsole: '#e4edf1', laces: '#eef4f7', lining: '#6c7c87' },
      },
      {
        name: 'Graphite / Silver',
        swatches: ['#3b4049', '#9ca3af', '#1a1c21'],
        palette: { upper: '#3b4049', accent: '#9ca3af', sole: '#1a1c21', midsole: '#5a606b', laces: '#262930', lining: '#21242a' },
      },
      {
        name: 'Pure White / Ice',
        swatches: ['#f2f4f7', '#cbd5e1', '#dce7ee'],
        palette: { upper: '#f2f4f7', accent: '#cbd5e1', sole: '#dce7ee', midsole: '#f8fafc', laces: '#ffffff', lining: '#94a3b8' },
      },
    ],
  },
  {
    id: 'nova-07',
    name: 'NOVA',
    series: '07',
    fullName: 'NOVA 07',
    collection: 'SERIES 01 · ATELIER EDITION',
    category: 'Retro',
    price: 290,
    description:
      'Warm desert-inspired layering crafted with shaggy taupe suede, sand ripstop panels, and an ergonomic cream rocker sole.',
    materials: ['Shaggy Taupe Suede', 'Ballistic Ripstop', 'Cork Footbed', 'Vulcanized Rubber'],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colorways: [
      {
        name: 'Desert Sand / Taupe',
        swatches: ['#c5b095', '#8b7965', '#ede7da'],
        palette: { upper: '#c5b095', accent: '#8b7965', sole: '#5c5043', midsole: '#ede7da', laces: '#dfd5c5', lining: '#6e5e4e' },
      },
      {
        name: 'Burnt Clay / Charcoal',
        swatches: ['#a85232', '#2f3136', '#e6dfd5'],
        palette: { upper: '#a85232', accent: '#2f3136', sole: '#1c1d21', midsole: '#e6dfd5', laces: '#2c2d32', lining: '#6b331f' },
      },
      {
        name: 'Olive Drab / Cream',
        swatches: ['#5b614b', '#e5dfd1', '#2c3024'],
        palette: { upper: '#5b614b', accent: '#e5dfd1', sole: '#2c3024', midsole: '#ebe5d8', laces: '#3a3f30', lining: '#383d2e' },
      },
    ],
  },
  {
    id: 'kinetic-11',
    name: 'KINETIC',
    series: '11',
    fullName: 'KINETIC 11',
    collection: 'SERIES 03 · PERFORMANCE LAB',
    category: 'Trail',
    price: 340,
    description:
      'Precision-engineered metallic runner uniting brushed titanium synthetics, dark graphite air-mesh, and a carbon-reinforced midfoot shank.',
    materials: ['Brushed Titanium Synthetic', 'Graphite Air-Mesh', 'Carbon Midfoot Shank', 'High-Abrasion Rubber'],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colorways: [
      {
        name: 'Titanium / Graphite',
        swatches: ['#9aa2ad', '#464b54', '#1d2026'],
        palette: { upper: '#9aa2ad', accent: '#464b54', sole: '#1d2026', midsole: '#6e7580', laces: '#2e3238', lining: '#272b30' },
      },
      {
        name: 'Stealth Black / Orange',
        swatches: ['#18191e', '#ff5a00', '#0f1014'],
        palette: { upper: '#18191e', accent: '#ff5a00', sole: '#0f1014', midsole: '#22242b', laces: '#141519', lining: '#ff5a00' },
      },
      {
        name: 'Platinum / Ice',
        swatches: ['#d4d8df', '#8d96a3', '#aebbc7'],
        palette: { upper: '#d4d8df', accent: '#8d96a3', sole: '#aebbc7', midsole: '#e8ecf0', laces: '#f0f3f7', lining: '#646c78' },
      },
    ],
  },
  {
    id: 'phantom-03',
    name: 'PHANTOM',
    series: '03',
    fullName: 'PHANTOM 03',
    collection: 'SERIES 02 · COURT ARCHIVE',
    category: 'Retro',
    price: 260,
    description:
      'Crisp court-inspired minimalism featuring optic white calfskin, deep midnight navy heel tabs, and a classic raw honey gum outsole.',
    materials: ['Optic White Calfskin', 'Midnight Navy Suede', 'Organic Cotton Laces', 'Raw Honey Gum'],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colorways: [
      {
        name: 'Optic White / Navy Gum',
        swatches: ['#f0f1f4', '#1d2b47', '#b0783e'],
        palette: { upper: '#f0f1f4', accent: '#1d2b47', sole: '#b0783e', midsole: '#f5f5f7', laces: '#ffffff', lining: '#1d2b47' },
      },
      {
        name: 'Chalk / Forest Green',
        swatches: ['#eceae3', '#1e4231', '#a6713d'],
        palette: { upper: '#eceae3', accent: '#1e4231', sole: '#a6713d', midsole: '#f3f1eb', laces: '#f7f6f2', lining: '#1e4231' },
      },
      {
        name: 'Carbon / Raw Gum',
        swatches: ['#1a1b1f', '#32353d', '#a6703c'],
        palette: { upper: '#1a1b1f', accent: '#32353d', sole: '#a6703c', midsole: '#1f2026', laces: '#15161a', lining: '#2a2c33' },
      },
    ],
  },
  {
    id: 'vortex-09',
    name: 'VORTEX',
    series: '09',
    fullName: 'VORTEX 09',
    collection: 'SERIES 03 · UTILITY LUXE',
    category: 'Trail',
    price: 305,
    description:
      'Rugged luxury workwear aesthetic translated into a refined low-top silhouette with water-repellent wheat nubuck and tonal amber lugs.',
    materials: ['Water-Repellent Nubuck', 'Waxed Canvas', 'Brushed Brass Eyelets', 'Amber Lugged Gum'],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colorways: [
      {
        name: 'Wheat Ochre / Amber',
        swatches: ['#c8913d', '#996924', '#6b471a'],
        palette: { upper: '#c8913d', accent: '#996924', sole: '#6b471a', midsole: '#b58034', laces: '#7a521e', lining: '#4d3312' },
      },
      {
        name: 'Espresso / Raw Suede',
        swatches: ['#3d2b22', '#705141', '#1f1612'],
        palette: { upper: '#3d2b22', accent: '#705141', sole: '#1f1612', midsole: '#2e2019', laces: '#261a14', lining: '#4a3429' },
      },
      {
        name: 'Stone Grey / Obsidian',
        swatches: ['#7a7d82', '#3b3d42', '#17181c'],
        palette: { upper: '#7a7d82', accent: '#3b3d42', sole: '#17181c', midsole: '#4e5157', laces: '#282a2e', lining: '#2c2e33' },
      },
    ],
  },
  {
    id: 'pulse-05',
    name: 'PULSE',
    series: '05',
    fullName: 'PULSE 05',
    collection: 'SERIES 01 · LIMITED DROP',
    category: 'Retro',
    price: 280,
    description:
      'High-impact statement silhouette wrapped in deep crimson nubuck with stark white architectural accents and carbon tread pods.',
    materials: ['Crimson Nubuck', 'Ballistic Mesh', 'Supple Leather Lining', 'Carbon Tread Pods'],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colorways: [
      {
        name: 'Crimson / Pure White',
        swatches: ['#b51b28', '#f2f2f5', '#191a1f'],
        palette: { upper: '#b51b28', accent: '#f2f2f5', sole: '#191a1f', midsole: '#f0f0f2', laces: '#f5f5f7', lining: '#1e1e22' },
      },
      {
        name: 'Cobalt Blue / Chalk',
        swatches: ['#1d4ed8', '#f0f1f4', '#16181f'],
        palette: { upper: '#1d4ed8', accent: '#f0f1f4', sole: '#16181f', midsole: '#f0f1f4', laces: '#ffffff', lining: '#152c6e' },
      },
      {
        name: 'Onyx / Crimson Accent',
        swatches: ['#191a1f', '#b51b28', '#111216'],
        palette: { upper: '#191a1f', accent: '#b51b28', sole: '#111216', midsole: '#22242b', laces: '#141519', lining: '#b51b28' },
      },
    ],
  },
  {
    id: 'aero-01',
    name: 'AERO',
    series: '01',
    fullName: 'AERO 01',
    collection: 'SERIES 03 · FUTURE RUNNER',
    category: 'Minimal',
    price: 330,
    description:
      'Sculpted future-runner balancing luminous pearl leather with frost aqua knit zones and a responsive Pebax energy core.',
    materials: ['3D Engineered Knit', 'Pearl Full-Grain Leather', 'Pebax Energy Core', 'Translucent Ice Sole'],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colorways: [
      {
        name: 'Frost Aqua / Pearl',
        swatches: ['#7ec4c6', '#e4eaec', '#9ecfd4'],
        palette: { upper: '#7ec4c6', accent: '#e4eaec', sole: '#9ecfd4', midsole: '#eef4f5', laces: '#f2f7f8', lining: '#4d8a8e' },
      },
      {
        name: 'Lilac Mist / White',
        swatches: ['#b8adc8', '#eceaf0', '#8d80a1'],
        palette: { upper: '#b8adc8', accent: '#eceaf0', sole: '#8d80a1', midsole: '#f2f0f5', laces: '#ffffff', lining: '#695d7a' },
      },
      {
        name: 'Obsidian / Frost',
        swatches: ['#1c1e24', '#7ec4c6', '#101216'],
        palette: { upper: '#1c1e24', accent: '#7ec4c6', sole: '#101216', midsole: '#252830', laces: '#16181d', lining: '#4d8a8e' },
      },
    ],
  },
  {
    id: 'monolith-06',
    name: 'MONOLITH',
    series: '06',
    fullName: 'MONOLITH 06',
    collection: 'SERIES 01 · FLAGSHIP NOIR',
    category: 'Minimal',
    price: 350,
    description:
      'Our signature nocturnal flagship. Triple-black matte nubuck, ballistic nylon, and stealth carbon accents built for understated dominance.',
    materials: ['Matte Black Nubuck', 'Ballistic Cordura Nylon', 'Carbon Heel Plate', 'Stealth Rubber'],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colorways: [
      {
        name: 'Matte Obsidian / Carbon',
        swatches: ['#1b1c20', '#2e3038', '#0e0f12'],
        palette: { upper: '#1b1c20', accent: '#2e3038', sole: '#0e0f12', midsole: '#17181c', laces: '#121317', lining: '#24262c' },
      },
      {
        name: 'Obsidian / Solar Orange',
        swatches: ['#18191d', '#ff5a00', '#0e0f12'],
        palette: { upper: '#18191d', accent: '#ff5a00', sole: '#0e0f12', midsole: '#17181c', laces: '#121317', lining: '#ff5a00' },
      },
      {
        name: 'Concrete / Charcoal',
        swatches: ['#5b5f66', '#2b2d33', '#16171b'],
        palette: { upper: '#5b5f66', accent: '#2b2d33', sole: '#16171b', midsole: '#3a3d45', laces: '#26282e', lining: '#222429' },
      },
    ],
  },
  {
    id: 'flux-12',
    name: 'FLUX',
    series: '12',
    fullName: 'FLUX 12',
    collection: 'SERIES 03 · ATELIER LIMITED',
    category: 'Trail',
    price: 315,
    description:
      'Limited atelier edition combining warm chalk suede with burnt amber technical webbing and a deep espresso lugged outsole.',
    materials: ['Warm Chalk Suede', 'Burnt Amber Webbing', 'Espresso Calfskin', 'Vibram Megagrip Sole'],
    sizes: [7, 8, 9, 10, 11, 12, 13],
    colorways: [
      {
        name: 'Chalk / Burnt Amber',
        swatches: ['#e3d9cc', '#d9621c', '#36241d'],
        palette: { upper: '#e3d9cc', accent: '#d9621c', sole: '#36241d', midsole: '#efe8de', laces: '#3b2820', lining: '#b84c12' },
      },
      {
        name: 'Charcoal / Amber',
        swatches: ['#2b2d33', '#d9621c', '#15161a'],
        palette: { upper: '#2b2d33', accent: '#d9621c', sole: '#15161a', midsole: '#222429', laces: '#1b1c20', lining: '#b84c12' },
      },
      {
        name: 'Moss / Espresso',
        swatches: ['#546148', '#3b2820', '#1f1713'],
        palette: { upper: '#546148', accent: '#3b2820', sole: '#1f1713', midsole: '#d9d2c5', laces: '#2e2019', lining: '#3b2820' },
      },
    ],
  },
];

const GLB_URLS = [
  'https://cdn.jsdelivr.net/gh/KhronosGroup/glTF-Sample-Assets@main/Models/MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb',
  'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb',
];

// ============================================================================
// PROCEDURAL TEXTURES (TIGHT SHELF NEON, SUBTLE SPOTLIGHT, CONTACT SHADOW)
// ============================================================================
function createRadialTexture(stops) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 2, 128, 128, 128);
  stops.forEach(([offset, color]) => grad.addColorStop(offset, color));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// Tight, sophisticated horizontal neon reflection directly beneath the shelf
function createTightNeonGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 12, 6, 128, 22, 118);
  grad.addColorStop(0.0, 'rgba(255, 115, 25, 0.72)');
  grad.addColorStop(0.28, 'rgba(255, 82, 0, 0.34)');
  grad.addColorStop(0.62, 'rgba(255, 60, 0, 0.08)');
  grad.addColorStop(1.0, 'rgba(255, 50, 0, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// ============================================================================
// APPLY PBR COLORWAY TO CLONED GLB OR PROCEDURAL SNEAKER (LIVE UPDATABLE)
// ============================================================================
function applyColorwayToModel(root, palette) {
  const upperCol = new THREE.Color(palette.upper);
  const accentCol = new THREE.Color(palette.accent);
  const soleCol = new THREE.Color(palette.sole);
  const midsoleCol = new THREE.Color(palette.midsole);
  const lacesCol = new THREE.Color(palette.laces);
  const liningCol = new THREE.Color(palette.lining);

  let meshIndex = 0;
  root.traverse((child) => {
    if (!child.isMesh || !child.material) return;
    child.castShadow = true;
    child.receiveShadow = true;

    // Clone once on first pass, reuse thereafter for zero-allocation live switching
    if (!child.userData.vantaCloned) {
      child.material = child.material.clone();
      child.userData.vantaCloned = true;
    }

    const mat = child.material;
    const name = `${child.name} ${mat.name || ''}`.toLowerCase();

    if (name.includes('lace')) {
      mat.map = null;
      mat.color.copy(lacesCol);
      mat.roughness = 0.88;
      mat.metalness = 0.02;
    } else if (name.includes('sole') || name.includes('outsole') || name.includes('tread')) {
      mat.map = null;
      mat.color.copy(soleCol);
      mat.roughness = 0.72;
      mat.metalness = 0.05;
    } else if (name.includes('midsole') || name.includes('foam')) {
      mat.map = null;
      mat.color.copy(midsoleCol);
      mat.roughness = 0.56;
      mat.metalness = 0.04;
    } else if (name.includes('inner') || name.includes('lining') || name.includes('collar')) {
      mat.map = null;
      mat.color.copy(liningCol);
      mat.roughness = 0.92;
      mat.metalness = 0.0;
    } else if (
      name.includes('stripe') ||
      name.includes('patch') ||
      name.includes('logo') ||
      name.includes('heel') ||
      name.includes('eyelet')
    ) {
      mat.map = null;
      mat.color.copy(accentCol);
      mat.roughness = 0.44;
      mat.metalness = 0.14;
    } else {
      mat.map = null;
      mat.color.copy(meshIndex % 2 === 0 ? upperCol : accentCol);
      mat.roughness = 0.74;
      mat.metalness = 0.06;
    }

    mat.needsUpdate = true;
    meshIndex++;
  });
}

// ============================================================================
// HIGH-DETAIL SCULPTED PBR PROCEDURAL SNEAKER FALLBACK (OFFLINE ONLY)
// ============================================================================
function createProceduralSneaker(palette) {
  const group = new THREE.Group();

  const upperMat = new THREE.MeshStandardMaterial({ color: palette.upper, roughness: 0.76, metalness: 0.05 });
  const accentMat = new THREE.MeshStandardMaterial({ color: palette.accent, roughness: 0.5, metalness: 0.12 });
  const midsoleMat = new THREE.MeshStandardMaterial({ color: palette.midsole, roughness: 0.6, metalness: 0.04 });
  const soleMat = new THREE.MeshStandardMaterial({ color: palette.sole, roughness: 0.78, metalness: 0.05 });
  const lacesMat = new THREE.MeshStandardMaterial({ color: palette.laces, roughness: 0.9 });

  const midsoleShape = new THREE.Shape();
  midsoleShape.moveTo(-0.72, 0.04);
  midsoleShape.quadraticCurveTo(-0.3, 0.0, 0.25, 0.02);
  midsoleShape.quadraticCurveTo(0.68, 0.04, 0.76, 0.13);
  midsoleShape.quadraticCurveTo(0.7, 0.21, 0.2, 0.17);
  midsoleShape.quadraticCurveTo(-0.35, 0.18, -0.74, 0.24);
  midsoleShape.quadraticCurveTo(-0.78, 0.14, -0.72, 0.04);

  const midsoleGeo = new THREE.ExtrudeGeometry(midsoleShape, {
    depth: 0.44,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.04,
    bevelSegments: 5,
  });
  midsoleGeo.center();
  const midsole = new THREE.Mesh(midsoleGeo, midsoleMat);
  midsole.name = 'midsole';
  midsole.position.set(0, 0.14, 0);
  group.add(midsole);

  const outsole = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.06, 0.48), soleMat);
  outsole.name = 'outsole';
  outsole.position.set(0.01, 0.03, 0);
  group.add(outsole);

  const upperShape = new THREE.Shape();
  upperShape.moveTo(-0.68, 0.18);
  upperShape.quadraticCurveTo(-0.66, 0.64, -0.34, 0.66);
  upperShape.quadraticCurveTo(-0.1, 0.62, 0.14, 0.44);
  upperShape.quadraticCurveTo(0.55, 0.36, 0.72, 0.22);
  upperShape.lineTo(0.7, 0.16);
  upperShape.lineTo(-0.68, 0.18);

  const upperGeo = new THREE.ExtrudeGeometry(upperShape, {
    depth: 0.36,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 6,
  });
  upperGeo.center();
  const upper = new THREE.Mesh(upperGeo, upperMat);
  upper.name = 'upper';
  upper.position.set(-0.02, 0.39, 0);
  group.add(upper);

  const heel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.24, 0.34, 24, 1, false, Math.PI * 0.5, Math.PI),
    accentMat
  );
  heel.name = 'heel';
  heel.rotation.z = Math.PI * 0.06;
  heel.position.set(-0.52, 0.36, 0);
  group.add(heel);

  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const x = -0.08 + t * 0.36;
    const y = 0.56 - t * 0.16;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x - 0.03, y, -0.15),
      new THREE.Vector3(x + 0.02, y + 0.03, 0),
      new THREE.Vector3(x + 0.05, y - 0.02, 0.15),
    ]);
    const lace = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.014, 8, false), lacesMat);
    lace.name = 'laces';
    group.add(lace);
  }

  return group;
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Responsive breakpoint detection (< 768px = Dedicated Mobile Layout)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // Core Showroom & Product State
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedColorways, setSelectedColorways] = useState(() => SNEAKERS.map(() => 0));
  const [selectedSize, setSelectedSize] = useState(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isLoading3D, setIsLoading3D] = useState(true);
  const [wallProgress, setWallProgress] = useState(0.5);

  // Accordion State (Collapsed by default!)
  const [openAccordion, setOpenAccordion] = useState(null);

  // E-Commerce State
  const [cart, setCart] = useState([
    { sneakerId: 'rift-08', colorwayIdx: 0, size: 10, quantity: 1 },
  ]);
  const [wishlist, setWishlist] = useState(['verge-10']);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Refs for Persistent 60fps Three.js Scene
  const mountRef = useRef(null);
  const mobileStageRef = useRef(null);
  const slotsRef = useRef([]);
  const isMobileRef = useRef(isMobile);
  const selectedIndexRef = useRef(null);
  const hoveredIndexRef = useRef(null);
  const autoRotateRef = useRef(true);
  const activeCategoryRef = useRef('All');

  // Camera & Interaction Refs
  const wallPanXRef = useRef(0);
  const targetWallPanXRef = useRef(0);
  const wallVelocityRef = useRef(0);
  const spotlightZoomRef = useRef(1.0);
  const targetSpotlightZoomRef = useRef(1.0);
  const inspectAnglesRef = useRef({ yaw: -0.22, pitch: 0.05 });
  const targetInspectAnglesRef = useRef({ yaw: -0.22, pitch: 0.05 });
  const isDraggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const pinchDistRef = useRef(null);

  useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      isMobileRef.current = mobile;
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    selectedIndexRef.current = selectedIndex;
    if (selectedIndex !== null) {
      targetInspectAnglesRef.current = { yaw: -0.22, pitch: 0.05 };
      targetSpotlightZoomRef.current = 1.0;
      setOpenAccordion(null); // Always collapsed by default when opening a sneaker
    }
  }, [selectedIndex]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    activeCategoryRef.current = activeCategory;
  }, [activeCategory]);

  // Live-update 3D sneaker PBR materials when colorway changes
  const handleSelectColorway = useCallback((sneakerIdx, cwIdx) => {
    setSelectedColorways((prev) => {
      const next = [...prev];
      next[sneakerIdx] = cwIdx;
      return next;
    });
    const slot = slotsRef.current[sneakerIdx];
    if (slot && slot.modelRoot) {
      const palette = SNEAKERS[sneakerIdx].colorways[cwIdx].palette;
      applyColorwayToModel(slot.modelRoot, palette);
    }
  }, []);

  const selectedSneaker = selectedIndex !== null ? SNEAKERS[selectedIndex] : null;
  const activeColorwayIdx = selectedIndex !== null ? selectedColorways[selectedIndex] : 0;
  const activeColorway = selectedSneaker ? selectedSneaker.colorways[activeColorwayIdx] : null;

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );
  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const s = SNEAKERS.find((x) => x.id === item.sneakerId);
        return sum + (s ? s.price * item.quantity : 0);
      }, 0),
    [cart]
  );

  // ==========================================================================
  // PERSISTENT THREE.JS WEBGL SHOWROOM SCENE
  // ==========================================================================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. HiDPI Sharp WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 2. Deep Matte Black Scene & Clean Studio Environment
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#08080a');
    scene.fog = new THREE.FogExp2('#08080a', 0.032);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    scene.environment = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environmentIntensity = 0.78;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3. Camera
    const camera = new THREE.PerspectiveCamera(
      34,
      container.clientWidth / container.clientHeight,
      0.1,
      60
    );
    camera.position.set(0, 0.04, 8.2);
    const currentLookAt = new THREE.Vector3(0, 0, 0);
    const targetCamPos = new THREE.Vector3(0, 0.04, 8.2);
    const targetLookAt = new THREE.Vector3(0, 0, 0);

    // 4. Clean Studio Lighting (Zero Yellow/Orange Wash)
    const ambientLight = new THREE.AmbientLight('#e2e6f0', 0.32);
    scene.add(ambientLight);

    const topKeyLight = new THREE.DirectionalLight('#ffffff', 1.55);
    topKeyLight.position.set(2.5, 9, 6.5);
    topKeyLight.castShadow = true;
    topKeyLight.shadow.mapSize.set(2048, 2048);
    topKeyLight.shadow.bias = -0.0004;
    scene.add(topKeyLight);

    const rimLight = new THREE.DirectionalLight('#b4c6e0', 0.58);
    rimLight.position.set(-5, 4.5, -4);
    scene.add(rimLight);

    // 5. Smooth Deep Matte Black Studio Wall (Zero Grainy Grey)
    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 18),
      new THREE.MeshStandardMaterial({
        color: '#0b0b0e',
        roughness: 0.94,
        metalness: 0.04,
      })
    );
    backWall.position.set(0, 0, -0.78);
    backWall.receiveShadow = true;
    scene.add(backWall);

    // Shared Subtle Textures
    const spotGlowTex = createRadialTexture([
      [0.0, 'rgba(255, 255, 255, 0.14)'],
      [0.45, 'rgba(220, 230, 245, 0.04)'],
      [1.0, 'rgba(0, 0, 0, 0.0)'],
    ]);
    const contactShadowTex = createRadialTexture([
      [0.0, 'rgba(0, 0, 0, 0.88)'],
      [0.45, 'rgba(0, 0, 0, 0.35)'],
      [1.0, 'rgba(0, 0, 0, 0.0)'],
    ]);
    const tightNeonTex = createTightNeonGlowTexture();

    // Shared Brushed Dark Metallic Shelf Geometries
    const shelfWidth = 1.92;
    const shelfDepth = 0.82;
    const shelfGeo = new THREE.BoxGeometry(shelfWidth, 0.036, shelfDepth);
    const shelfMat = new THREE.MeshStandardMaterial({
      color: '#17191f',
      roughness: 0.24,
      metalness: 0.86,
    });
    // Razor-sharp thin orange neon strip recessed beneath shelf
    const neonBarGeo = new THREE.BoxGeometry(shelfWidth * 0.9, 0.012, 0.018);
    const hitBoxGeo = new THREE.BoxGeometry(2.1, 1.5, 1.2);
    const hitBoxMat = new THREE.MeshBasicMaterial({ visible: false });

    // 2 Rows x 6 Columns Layout
    const cols = 6;
    const colSpacing = 2.55;
    const rowSpacing = 1.88;
    const slots = [];
    const hitMeshes = [];

    SNEAKERS.forEach((sneaker, index) => {
      const row = Math.floor(index / cols);
      const col = index % cols;
      const x = (col - (cols - 1) / 2) * colSpacing;
      const y = row === 0 ? rowSpacing * 0.52 : -rowSpacing * 0.52;

      const slotGroup = new THREE.Group();
      slotGroup.position.set(x, y, 0);
      scene.add(slotGroup);

      // Shelf Assembly Group (allows shelf + neon + shadow to lower smoothly together when tilted)
      const shelfAssembly = new THREE.Group();
      slotGroup.add(shelfAssembly);

      // Dark Brushed Metallic Floating Shelf
      const shelfMesh = new THREE.Mesh(shelfGeo, shelfMat);
      shelfMesh.position.set(0, -0.5, -0.16);
      shelfMesh.receiveShadow = true;
      shelfAssembly.add(shelfMesh);

      // Thin Recessed Orange Neon LED Strip
      const neonMat = new THREE.MeshStandardMaterial({
        color: '#1c0c04',
        emissive: new THREE.Color('#ff5a00'),
        emissiveIntensity: 0,
        roughness: 0.15,
      });
      const neonBar = new THREE.Mesh(neonBarGeo, neonMat);
      neonBar.position.set(0, -0.524, 0.18);
      shelfAssembly.add(neonBar);

      // Tightly Attenuated Physical Orange PointLight (Strictly Sole & Shelf Edge)
      const neonLight = new THREE.PointLight('#ff5a00', 0, 1.85, 2.0);
      neonLight.position.set(0, -0.44, 0.24);
      shelfAssembly.add(neonLight);

      // Tight Under-Shelf Wall Reflection (No Scene Wash)
      const neonWashMat = new THREE.MeshBasicMaterial({
        map: tightNeonTex,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const neonWash = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 0.52), neonWashMat);
      neonWash.position.set(0, -0.74, -0.74);
      shelfAssembly.add(neonWash);

      // Soft Overhead Studio Spotlight Wash
      const spotWashMat = new THREE.MeshBasicMaterial({
        map: spotGlowTex,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const spotWash = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.65), spotWashMat);
      spotWash.position.set(0, 0.14, -0.75);
      slotGroup.add(spotWash);

      // Crisp Contact Shadow on Shelf
      const contactShadowMat = new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      });
      const contactShadow = new THREE.Mesh(
        new THREE.PlaneGeometry(1.38, 0.58),
        contactShadowMat
      );
      contactShadow.rotation.x = -Math.PI / 2;
      contactShadow.position.set(0, -0.48, -0.06);
      shelfAssembly.add(contactShadow);

      // Persistent Sneaker Pivot
      const sneakerPivot = new THREE.Group();
      sneakerPivot.position.set(0, -0.465, -0.04);
      slotGroup.add(sneakerPivot);

      // Raycast Hit Box
      const hitMesh = new THREE.Mesh(hitBoxGeo, hitBoxMat);
      hitMesh.position.set(0, 0.05, 0);
      hitMesh.userData = { index };
      slotGroup.add(hitMesh);
      hitMeshes.push(hitMesh);

      slots.push({
        index,
        sneaker,
        slotGroup,
        shelfAssembly,
        sneakerPivot,
        modelRoot: null,
        localBoxCorners: null,
        contactShadow,
        contactShadowMat,
        neonMat,
        neonLight,
        neonWashMat,
        spotWashMat,
        baseX: x,
        baseY: y,
        neonLevel: 0,
        elevateY: 0,
        shelfDrop: 0,
        tiltLift: 0,
      });
    });

    slotsRef.current = slots;

    // 6. Load Photorealistic Khronos GLB Model
    const loader = new GLTFLoader();
    let isDisposed = false;

    const mountModels = (templateScene, isGLB) => {
      if (isDisposed) return;

      const box = new THREE.Box3().setFromObject(templateScene);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const maxDim = Math.max(size.x, size.y, size.z);
      const targetScale = 1.44 / maxDim;

      slots.forEach((slot) => {
        const clone = isGLB
          ? templateScene.clone(true)
          : createProceduralSneaker(slot.sneaker.colorways[0].palette);

        applyColorwayToModel(clone, slot.sneaker.colorways[0].palette);

        const wrapper = new THREE.Group();
        clone.scale.setScalar(targetScale);
        clone.position.set(
          -center.x * targetScale,
          -box.min.y * targetScale,
          -center.z * targetScale
        );
        wrapper.rotation.y = isGLB ? Math.PI * 0.02 : 0;
        wrapper.add(clone);

        // Precompute exact 8 local bounding-box corners in sneakerPivot's local space
        wrapper.updateMatrixWorld(true);
        const localBox = new THREE.Box3().setFromObject(wrapper);
        const { min, max } = localBox;
        slot.localBoxCorners = [
          new THREE.Vector3(min.x, min.y, min.z),
          new THREE.Vector3(min.x, min.y, max.z),
          new THREE.Vector3(min.x, max.y, min.z),
          new THREE.Vector3(min.x, max.y, max.z),
          new THREE.Vector3(max.x, min.y, min.z),
          new THREE.Vector3(max.x, min.y, max.z),
          new THREE.Vector3(max.x, max.y, min.z),
          new THREE.Vector3(max.x, max.y, max.z),
        ];

        slot.sneakerPivot.add(wrapper);
        slot.modelRoot = clone;
      });

      setIsLoading3D(false);
    };

    const loadGLB = (idx = 0) => {
      if (idx >= GLB_URLS.length) {
        mountModels(createProceduralSneaker(SNEAKERS[0].colorways[0].palette), false);
        return;
      }
      loader.load(
        GLB_URLS[idx],
        (gltf) => mountModels(gltf.scene, true),
        undefined,
        () => loadGLB(idx + 1)
      );
    };
    loadGLB(0);

    // 7. Pointer & Touch Interactions (Wall Swipe + Desktop 360° Drag)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let prevX = 0;
    let prevY = 0;

    const getWallLimit = () => (window.innerWidth < 768 ? 5.3 : 3.9);

    const updatePointer = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e) => {
      // On mobile spotlight, touches are handled exclusively by the dedicated 3D stage
      if (isMobileRef.current && selectedIndexRef.current !== null) return;
      isDraggingRef.current = true;
      dragMovedRef.current = false;
      wallVelocityRef.current = 0;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      if (isMobileRef.current && selectedIndexRef.current !== null) return;
      updatePointer(e.clientX, e.clientY);

      if (isDraggingRef.current) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMovedRef.current = true;
        prevX = e.clientX;
        prevY = e.clientY;

        if (selectedIndexRef.current !== null) {
          targetInspectAnglesRef.current.yaw += dx * 0.0085;
          targetInspectAnglesRef.current.pitch = THREE.MathUtils.clamp(
            targetInspectAnglesRef.current.pitch + dy * 0.0065,
            -0.85,
            1.15
          );
        } else {
          const limit = getWallLimit();
          const sensitivity = window.innerWidth < 768 ? 0.013 : 0.0085;
          targetWallPanXRef.current = THREE.MathUtils.clamp(
            targetWallPanXRef.current - dx * sensitivity,
            -limit,
            limit
          );
          wallVelocityRef.current = -dx * sensitivity * 0.35;
        }
        return;
      }

      if (selectedIndexRef.current === null && !isMobileRef.current) {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        if (hits.length > 0) {
          const idx = hits[0].object.userData.index;
          if (hoveredIndexRef.current !== idx) {
            hoveredIndexRef.current = idx;
            setHoveredIndex(idx);
          }
          renderer.domElement.style.cursor = 'pointer';
        } else {
          if (hoveredIndexRef.current !== null) {
            hoveredIndexRef.current = null;
            setHoveredIndex(null);
          }
          renderer.domElement.style.cursor = 'grab';
        }
      }
    };

    const onPointerUp = (e) => {
      if (isMobileRef.current && selectedIndexRef.current !== null) return;
      const wasDrag = dragMovedRef.current;
      isDraggingRef.current = false;

      if (!wasDrag && selectedIndexRef.current === null) {
        updatePointer(e.clientX, e.clientY);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        if (hits.length > 0) {
          const idx = hits[0].object.userData.index;
          setSelectedIndex(idx);
          setSelectedSize(null);
        }
      }
    };

    const onWheel = (e) => {
      if (isMobileRef.current && selectedIndexRef.current !== null) return;
      e.preventDefault();
      if (selectedIndexRef.current !== null) {
        targetSpotlightZoomRef.current = THREE.MathUtils.clamp(
          targetSpotlightZoomRef.current + e.deltaY * 0.0008,
          0.74,
          1.36
        );
      } else {
        const limit = getWallLimit();
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        targetWallPanXRef.current = THREE.MathUtils.clamp(
          targetWallPanXRef.current + delta * 0.0045,
          -limit,
          limit
        );
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('wheel', onWheel, { passive: false });

    // 8. Sharp HiDPI Resize Handler
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // 9. Persistent 60fps Animation Loop
    const clock = new THREE.Clock();
    let animFrameId;
    let lastProgressReport = 0;

    // Pre-allocated math helpers for zero-GC per-frame anti-clipping clearance
    const tempCorner = new THREE.Vector3();
    const tempQuat = new THREE.Quaternion();
    const tempScaleVec = new THREE.Vector3();
    const BASE_PIVOT_Y = -0.465;
    const BASE_SHELF_TOP_Y = -0.482; // shelfMesh.y (-0.5) + half height (0.018)
    const CLEARANCE_MARGIN = 0.06;
    const MAX_SHELF_DROP = 0.24;

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const smooth = 1 - Math.exp(-8.0 * dt);
      const fastSmooth = 1 - Math.exp(-11.0 * dt);

      const selIdx = selectedIndexRef.current;
      const hovIdx = hoveredIndexRef.current;
      const mobile = isMobileRef.current;
      const w = container.clientWidth;
      const h = container.clientHeight;
      const limit = getWallLimit();

      // Wall inertia decay when released
      if (!isDraggingRef.current && selIdx === null && Math.abs(wallVelocityRef.current) > 0.001) {
        targetWallPanXRef.current = THREE.MathUtils.clamp(
          targetWallPanXRef.current + wallVelocityRef.current,
          -limit,
          limit
        );
        wallVelocityRef.current *= 0.91;
      }

      wallPanXRef.current = THREE.MathUtils.lerp(
        wallPanXRef.current,
        targetWallPanXRef.current,
        smooth
      );
      spotlightZoomRef.current = THREE.MathUtils.lerp(
        spotlightZoomRef.current,
        targetSpotlightZoomRef.current,
        smooth
      );

      // Report wall progress smoothly for mobile indicator bar
      if (selIdx === null && performance.now() - lastProgressReport > 80) {
        lastProgressReport = performance.now();
        setWallProgress((wallPanXRef.current + limit) / (limit * 2));
      }

      // Camera Framing: Wall vs Desktop Spotlight vs Dedicated Mobile Stage Spotlight
      if (selIdx !== null) {
        const slot = slots[selIdx];

        if (mobile && mobileStageRef.current) {
          // Align 3D sneaker & shelf pixel-accurately to the transparent mobile stage div
          const rect = mobileStageRef.current.getBoundingClientRect();
          const stageCenterY = rect.top + rect.height * 0.5;
          const offsetY = h * 0.5 - stageCenterY;
          camera.setViewOffset(w, h, 0, offsetY, w, h);

          // Adaptive distance so entire sneaker fits cleanly at 320px, 375px, 390px, 430px
          const aspect = w / h;
          const mobileDist = aspect < 0.52 ? 4.35 : aspect < 0.62 ? 3.85 : 3.45;
          targetCamPos.set(slot.baseX, slot.baseY + 0.05, mobileDist * spotlightZoomRef.current);
          targetLookAt.set(slot.baseX, slot.baseY - 0.14, -0.05);
        } else {
          camera.clearViewOffset();
          // Desktop Spotlight: centered unobstructed sneaker between left title & right purchase panel
          const desktopZ = w < 1024 ? 3.4 : 3.05;
          targetCamPos.set(slot.baseX, slot.baseY + 0.06, desktopZ * spotlightZoomRef.current);
          targetLookAt.set(slot.baseX, slot.baseY - 0.12, -0.05);
        }

        if (autoRotateRef.current && !isDraggingRef.current) {
          targetInspectAnglesRef.current.yaw += dt * 0.34;
        }
      } else {
        camera.clearViewOffset();
        // Mobile Wall: frame ~2 sneakers per row sharply without cropping
        const aspect = w / h;
        const wallZ = mobile
          ? aspect < 0.52
            ? 12.6
            : 11.0
          : w < 1024
          ? 8.8
          : 7.6;
        targetCamPos.set(wallPanXRef.current, 0.04, wallZ);
        targetLookAt.set(wallPanXRef.current, 0.0, 0);
      }

      camera.position.lerp(targetCamPos, smooth);
      currentLookAt.lerp(targetLookAt, smooth);
      camera.lookAt(currentLookAt);

      inspectAnglesRef.current.yaw = THREE.MathUtils.lerp(
        inspectAnglesRef.current.yaw,
        targetInspectAnglesRef.current.yaw,
        fastSmooth
      );
      inspectAnglesRef.current.pitch = THREE.MathUtils.lerp(
        inspectAnglesRef.current.pitch,
        targetInspectAnglesRef.current.pitch,
        fastSmooth
      );

      // Determine center-focused sneaker on mobile wall for subtle shelf neon highlight
      let mobileFocusedIdx = -1;
      if (mobile && selIdx === null) {
        let minDist = Infinity;
        slots.forEach((s) => {
          const d = Math.abs(s.baseX - wallPanXRef.current);
          if (d < minDist) {
            minDist = d;
            mobileFocusedIdx = s.index;
          }
        });
      }

      // Update Persistent Slots
      slots.forEach((slot) => {
        const isSelected = selIdx === slot.index;
        const isHovered = selIdx === null && hovIdx === slot.index;
        const isMobileCenter = mobile && selIdx === null && slot.index === mobileFocusedIdx;
        const matchesCat =
          activeCategoryRef.current === 'All' ||
          slot.sneaker.category === activeCategoryRef.current;

        const targetNeon = isSelected ? 1.0 : isHovered ? 0.92 : isMobileCenter ? 0.55 : 0.0;
        slot.neonLevel = THREE.MathUtils.lerp(slot.neonLevel, targetNeon, fastSmooth);

        // Razor-sharp shelf neon & tightly attenuated sole reflection
        slot.neonMat.emissiveIntensity = slot.neonLevel * 4.2;
        slot.neonLight.intensity = slot.neonLevel * 2.2;
        slot.neonWashMat.opacity = slot.neonLevel * 0.65;

        const targetSpotOpacity =
          selIdx !== null
            ? isSelected
              ? 0.85
              : 0.02
            : matchesCat
            ? isHovered
              ? 0.9
              : 0.58
            : 0.1;
        slot.spotWashMat.opacity = THREE.MathUtils.lerp(
          slot.spotWashMat.opacity,
          targetSpotOpacity,
          smooth
        );

        const targetElev = isSelected ? 0.06 : isHovered ? 0.055 : 0.0;
        slot.elevateY = THREE.MathUtils.lerp(slot.elevateY, targetElev, fastSmooth);

        const targetScale = isSelected ? 1.08 : isHovered ? 1.04 : 1.0;
        tempScaleVec.set(targetScale, targetScale, targetScale);
        slot.sneakerPivot.scale.lerp(tempScaleVec, fastSmooth);

        if (isSelected) {
          slot.sneakerPivot.rotation.y = inspectAnglesRef.current.yaw;
          slot.sneakerPivot.rotation.x = inspectAnglesRef.current.pitch;
        } else {
          slot.sneakerPivot.rotation.y = THREE.MathUtils.lerp(
            slot.sneakerPivot.rotation.y,
            isHovered ? 0.1 : 0.0,
            smooth
          );
          slot.sneakerPivot.rotation.x = THREE.MathUtils.lerp(
            slot.sneakerPivot.rotation.x,
            0.0,
            smooth
          );
        }

        // Mathematically guaranteed anti-clipping between tilted sneaker and floating shelf
        const nominalPivotY = BASE_PIVOT_Y + slot.elevateY;
        let lowestRotatedY = 0;
        if (slot.localBoxCorners) {
          tempQuat.setFromEuler(slot.sneakerPivot.rotation);
          const currentScale = slot.sneakerPivot.scale.y;
          lowestRotatedY = Infinity;
          for (let i = 0; i < 8; i++) {
            tempCorner
              .copy(slot.localBoxCorners[i])
              .multiplyScalar(currentScale)
              .applyQuaternion(tempQuat);
            if (tempCorner.y < lowestRotatedY) lowestRotatedY = tempCorner.y;
          }
        }

        // Determine if tilted away from upright and compute clearance deficit
        const isTilted = Math.abs(slot.sneakerPivot.rotation.x) > 0.015;
        const requiredLowestY = BASE_SHELF_TOP_Y + CLEARANCE_MARGIN;
        const deficit = isTilted
          ? Math.max(0, requiredLowestY - (nominalPivotY + lowestRotatedY))
          : 0;

        // Smoothly split clearance: lower spotlighted shelf slightly + lift sneaker pivot
        const targetShelfDrop = isSelected ? Math.min(deficit * 0.45, MAX_SHELF_DROP) : 0;
        slot.shelfDrop = THREE.MathUtils.lerp(slot.shelfDrop, targetShelfDrop, fastSmooth);
        slot.shelfAssembly.position.y = -slot.shelfDrop;

        const shelfTopY = BASE_SHELF_TOP_Y - slot.shelfDrop;
        const targetTiltLift = isTilted
          ? Math.max(0, shelfTopY + CLEARANCE_MARGIN - (nominalPivotY + lowestRotatedY))
          : 0;
        slot.tiltLift = THREE.MathUtils.lerp(slot.tiltLift, targetTiltLift, fastSmooth);

        let finalPivotY = nominalPivotY + slot.tiltLift;

        // Hard per-frame floor clamp: sneaker lowest world Y can NEVER dip below shelfTopY + 0.06
        if (isTilted) {
          const minAllowedPivotY = shelfTopY + CLEARANCE_MARGIN - lowestRotatedY;
          if (finalPivotY < minAllowedPivotY) {
            finalPivotY = minAllowedPivotY;
            slot.tiltLift = finalPivotY - nominalPivotY;
          }
        }

        slot.sneakerPivot.position.y = finalPivotY;

        // Proportionally soften contact shadow as sneaker lifts off the shelf
        const liftFactor = Math.max(0, slot.tiltLift + slot.shelfDrop);
        slot.contactShadowMat.opacity = THREE.MathUtils.clamp(0.9 - liftFactor * 1.45, 0.14, 0.9);
        const shadowScale = 1 + liftFactor * 0.35;
        slot.contactShadow.scale.set(shadowScale, shadowScale, 1);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animFrameId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(domEl)) container.removeChild(domEl);
    };
  }, []);

  // ==========================================================================
  // DEDICATED MOBILE 3D STAGE TOUCH HANDLERS (360° ROTATE + PINCH-TO-ZOOM)
  // ==========================================================================
  const stageTouchRef = useRef({ x: 0, y: 0 });

  const onMobileStageTouchStart = (e) => {
    if (e.touches.length === 1) {
      isDraggingRef.current = true;
      stageTouchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    } else if (e.touches.length === 2) {
      isDraggingRef.current = true;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchDistRef.current = Math.hypot(dx, dy);
    }
  };

  const onMobileStageTouchMove = (e) => {
    if (e.touches.length === 1 && isDraggingRef.current) {
      const dx = e.touches[0].clientX - stageTouchRef.current.x;
      const dy = e.touches[0].clientY - stageTouchRef.current.y;
      stageTouchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      targetInspectAnglesRef.current.yaw += dx * 0.011;
      targetInspectAnglesRef.current.pitch = THREE.MathUtils.clamp(
        targetInspectAnglesRef.current.pitch + dy * 0.008,
        -0.85,
        1.15
      );
    } else if (e.touches.length === 2 && pinchDistRef.current !== null) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const delta = pinchDistRef.current - dist;
      pinchDistRef.current = dist;
      targetSpotlightZoomRef.current = THREE.MathUtils.clamp(
        targetSpotlightZoomRef.current + delta * 0.004,
        0.72,
        1.35
      );
    }
  };

  const onMobileStageTouchEnd = () => {
    isDraggingRef.current = false;
    pinchDistRef.current = null;
  };

  // ==========================================================================
  // NAVIGATION, 3D PRESETS, CART & WISHLIST HANDLERS
  // ==========================================================================
  const navigateSpotlight = useCallback((dir) => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + dir + SNEAKERS.length) % SNEAKERS.length
    );
    setSelectedSize(null);
  }, []);

  const setQuickAngle = (preset) => {
    setAutoRotate(false);
    if (preset === 'side') targetInspectAnglesRef.current = { yaw: 0, pitch: 0.04 };
    if (preset === 'front') targetInspectAnglesRef.current = { yaw: -Math.PI * 0.5, pitch: 0.08 };
    if (preset === 'heel') targetInspectAnglesRef.current = { yaw: Math.PI * 0.5, pitch: 0.08 };
    if (preset === 'sole') targetInspectAnglesRef.current = { yaw: 0.15, pitch: 1.08 };
  };

  const reset3DView = () => {
    targetInspectAnglesRef.current = { yaw: -0.22, pitch: 0.05 };
    targetSpotlightZoomRef.current = 1.0;
  };

  const toggleWishlist = (sneakerId) => {
    setWishlist((prev) =>
      prev.includes(sneakerId) ? prev.filter((id) => id !== sneakerId) : [...prev, sneakerId]
    );
  };

  const handleAddToBag = () => {
    if (!selectedSneaker || !selectedSize) return;
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.sneakerId === selectedSneaker.id &&
          item.colorwayIdx === activeColorwayIdx &&
          item.size === selectedSize
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [
        ...prev,
        {
          sneakerId: selectedSneaker.id,
          colorwayIdx: activeColorwayIdx,
          size: selectedSize,
          quantity: 1,
        },
      ];
    });
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      setCheckoutSuccess(false);
      setCartOpen(true);
    }, 500);
  };

  const updateCartQty = (idx, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (searchOpen) setSearchOpen(false);
        else if (cartOpen) setCartOpen(false);
        else if (wishlistOpen) setWishlistOpen(false);
        else if (selectedIndex !== null) setSelectedIndex(null);
      } else if (selectedIndex !== null && !cartOpen && !searchOpen && !wishlistOpen) {
        if (e.key === 'ArrowRight') navigateSpotlight(1);
        if (e.key === 'ArrowLeft') navigateSpotlight(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, cartOpen, searchOpen, wishlistOpen, navigateSpotlight]);

  const filteredSearchSneakers = SNEAKERS.filter((s) => {
    const matchCat = activeCategory === 'All' || s.category === activeCategory;
    const q = searchQuery.toLowerCase();
    return (
      matchCat &&
      (s.fullName.toLowerCase().includes(q) ||
        s.colorways.some((c) => c.name.toLowerCase().includes(q)))
    );
  });

  // Reusable Compact Single-Row 3D Rotation Toolbar (Fits cleanly at 320px!)
  const render3DToolbar = () => (
    <div className="w-full max-w-md mx-auto grid grid-cols-6 gap-1 border border-white/10 bg-[#0d0e12] p-1">
      {['side', 'front', 'heel', 'sole'].map((view) => (
        <button
          key={view}
          onClick={() => setQuickAngle(view)}
          className="py-2 text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors text-center"
        >
          {view}
        </button>
      ))}
      <button
        onClick={() => setAutoRotate((r) => !r)}
        aria-label={autoRotate ? 'Pause rotation' : 'Play rotation'}
        className="py-2 flex items-center justify-center text-zinc-300 hover:text-[#ff6a00] hover:bg-white/[0.06] transition-colors border-l border-white/10"
      >
        {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
      </button>
      <button
        onClick={reset3DView}
        aria-label="Reset 3D view"
        className="py-2 flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors border-l border-white/10"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>
    </div>
  );

  // Reusable Minimal Top Nav Bar
  const renderNavbar = (solidBg = false) => (
    <header
      className={`w-full px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between ${
        solidBg ? 'bg-[#08080a] border-b border-white/[0.06]' : 'bg-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <button
        onClick={() => {
          setSelectedIndex(null);
          setCartOpen(false);
          setWishlistOpen(false);
        }}
        className="flex items-center gap-2.5 focus:outline-none"
      >
        <span className="font-display text-lg sm:text-xl font-bold tracking-[0.28em] text-white">
          VANTA
        </span>
      </button>

      <div className="flex items-center gap-1.5 sm:gap-2.5">
        <button
          onClick={() => setSearchOpen(true)}
          aria-label="Search & Filter"
          className="p-2 text-zinc-300 hover:text-white transition-colors"
        >
          <Search className="w-4 h-4" />
        </button>

        <button
          onClick={() => setWishlistOpen(true)}
          aria-label="Wishlist"
          className="relative p-2 text-zinc-300 hover:text-white transition-colors"
        >
          <Heart className="w-4 h-4" />
          {wishlist.length > 0 && (
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#ff5a00]" />
          )}
        </button>

        <button
          onClick={() => {
            setCheckoutSuccess(false);
            setCartOpen(true);
          }}
          aria-label="Shopping Bag"
          className="relative p-2 text-white transition-colors"
        >
          <ShoppingBag className="w-4 h-4" />
          {totalCartItems > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#ff5a00] text-[9px] font-bold text-black flex items-center justify-center">
              {totalCartItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#08080a] text-white select-none">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@600;700&display=swap');
        html, body { font-family: 'Inter', sans-serif; background: #08080a; margin: 0; padding: 0; overflow: hidden; }
        .font-display { font-family: 'Space Grotesk', sans-serif; }
      `}</style>

      {/* PERSISTENT FULLSCREEN SHARP WEBGL SHOWROOM CANVAS */}
      <div ref={mountRef} className="fixed inset-0 w-full h-full z-0" />

      {/* Minimal Loading Screen */}
      {isLoading3D && (
        <div className="fixed inset-0 z-50 bg-[#08080a] flex flex-col items-center justify-center gap-4">
          <div className="font-display text-2xl font-bold tracking-[0.35em] text-white">
            VANTA
          </div>
          <div className="w-36 h-[1.5px] bg-zinc-900 overflow-hidden">
            <div className="w-1/2 h-full bg-[#ff5a00] animate-pulse" />
          </div>
        </div>
      )}

      {/* ====================================================================
          WALL VIEW OVERLAY (BOTH MOBILE & DESKTOP)
      ==================================================================== */}
      {selectedIndex === null && (
        <>
          <div className="fixed top-0 inset-x-0 z-20 pointer-events-auto">
            {renderNavbar(false)}
          </div>

          {/* Desktop Edge Pan Arrows */}
          {!isMobile && (
            <>
              <button
                onClick={() => {
                  targetWallPanXRef.current = Math.max(-3.9, targetWallPanXRef.current - 2.55);
                }}
                aria-label="Pan left"
                className="fixed left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 border border-white/10 bg-[#08080a]/70 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#ff5a00] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  targetWallPanXRef.current = Math.min(3.9, targetWallPanXRef.current + 2.55);
                }}
                aria-label="Pan right"
                className="fixed right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 border border-white/10 bg-[#08080a]/70 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#ff5a00] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Bottom Wall Status & Category Bar */}
          <div
            className="fixed bottom-0 inset-x-0 z-20 px-4 sm:px-8 pb-5 pt-3 flex flex-col sm:flex-row sm:items-end justify-between gap-3 pointer-events-none"
            style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
          >
            <div className="flex flex-col gap-1.5">
              <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                {hoveredIndex !== null ? (
                  <div className="flex items-center gap-2.5 text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff5a00]" />
                    <span className="font-display font-bold tracking-[0.16em]">
                      {SNEAKERS[hoveredIndex].fullName}
                    </span>
                    <span className="text-zinc-400">${SNEAKERS[hoveredIndex].price}</span>
                  </div>
                ) : (
                  <span>
                    {isMobile ? 'Swipe Wall · Tap Sneaker to Inspect' : 'Drag or Scroll Wall · Click Any Sneaker'}
                  </span>
                )}
              </div>

              {/* Minimal Horizontal Wall Progress Bar on Mobile */}
              {isMobile && (
                <div className="w-32 h-[2px] bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#ff5a00] transition-all duration-100"
                    style={{ width: `${Math.max(12, Math.min(100, wallProgress * 100))}%` }}
                  />
                </div>
              )}
            </div>

            <div className="flex items-center gap-1.5 pointer-events-auto">
              {['All', 'Trail', 'Retro', 'Minimal'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] border transition-colors ${
                    activeCategory === cat
                      ? 'border-[#ff5a00] bg-[#ff5a00]/15 text-white'
                      : 'border-white/10 bg-[#08080a]/70 text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* ====================================================================
          DEDICATED MOBILE PRODUCT SPOTLIGHT LAYOUT (< 768px) — ZERO OVERLAP
      ==================================================================== */}
      {selectedSneaker && isMobile && (
        <div className="fixed inset-0 z-10 overflow-y-auto overflow-x-hidden">
          {/* 1. Minimal VANTA Nav Bar (Sticky) */}
          <div className="sticky top-0 z-30">{renderNavbar(true)}</div>

          {/* 2, 3, 4. Solid Matte Black Editorial Header */}
          <div className="bg-[#08080a] px-5 pt-4 pb-3">
            {/* 2. Back to Wall + Prev/Next */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setSelectedIndex(null)}
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-zinc-400 active:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Wall</span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => navigateSpotlight(-1)}
                  aria-label="Previous sneaker"
                  className="w-8 h-8 border border-white/10 flex items-center justify-center text-zinc-300 active:border-[#ff5a00]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigateSpotlight(1)}
                  aria-label="Next sneaker"
                  className="w-8 h-8 border border-white/10 flex items-center justify-center text-zinc-300 active:border-[#ff5a00]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 3. Small Collection Label */}
            <div className="text-[10px] uppercase tracking-[0.24em] text-[#ff6a00] font-medium mb-1">
              {selectedSneaker.collection}
            </div>

            {/* 4. Large Sneaker Name & Price */}
            <div className="flex items-baseline justify-between gap-3">
              <h1 className="font-display text-4xl font-bold uppercase tracking-tight leading-none text-white">
                {selectedSneaker.name}{' '}
                <span className="text-zinc-500">{selectedSneaker.series}</span>
              </h1>
              <span className="font-display text-xl font-bold text-white shrink-0">
                ${selectedSneaker.price}
              </span>
            </div>
          </div>

          {/* 5 & 6. UNOBSTRUCTED INTERACTIVE 3D SNEAKER & NEON SHELF STAGE */}
          <div
            ref={mobileStageRef}
            onTouchStart={onMobileStageTouchStart}
            onTouchMove={onMobileStageTouchMove}
            onTouchEnd={onMobileStageTouchEnd}
            style={{ touchAction: 'none' }}
            className="w-full h-[310px] bg-transparent relative"
          />

          {/* 7–11. Solid Matte Black Controls & Purchase Configuration */}
          <div
            className="bg-[#08080a] px-5 pt-2 space-y-6"
            style={{ paddingBottom: 'max(2.5rem, env(safe-area-inset-bottom))' }}
          >
            {/* 7. Compact Single-Row 3D Rotation Controls */}
            <div>{render3DToolbar()}</div>

            {/* 8. Colourway Selector (Live Updates 3D PBR Materials) */}
            <div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] mb-2.5">
                <span className="text-zinc-500">Colourway</span>
                <span className="text-zinc-200 font-medium">{activeColorway.name}</span>
              </div>
              <div className="flex items-center gap-2.5">
                {selectedSneaker.colorways.map((cw, idx) => (
                  <button
                    key={cw.name}
                    onClick={() => handleSelectColorway(selectedIndex, idx)}
                    aria-label={cw.name}
                    className={`flex items-center gap-1 p-1.5 border transition-colors ${
                      activeColorwayIdx === idx
                        ? 'border-white bg-white/[0.06]'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    {cw.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="w-4 h-4 block border border-white/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </button>
                ))}
              </div>
            </div>

            {/* 9. Size Selector */}
            <div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] mb-2.5">
                <span className="text-zinc-500">Select Size (US)</span>
                {selectedSize && (
                  <span className="text-[#ff6a00] font-medium">US {selectedSize}</span>
                )}
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {selectedSneaker.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-2.5 text-xs font-semibold border transition-colors ${
                      selectedSize === sz
                        ? 'bg-white text-black border-white'
                        : 'bg-transparent text-zinc-300 border-white/15 active:border-white/50'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* 10. Add to Bag + Wishlist */}
            <div className="flex gap-2">
              <button
                disabled={!selectedSize || addedFeedback}
                onClick={handleAddToBag}
                className={`flex-1 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2 ${
                  addedFeedback
                    ? 'bg-emerald-500 text-black'
                    : selectedSize
                    ? 'bg-white text-black active:bg-[#ff5a00] active:text-white'
                    : 'bg-white/10 text-zinc-500 cursor-not-allowed'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : selectedSize ? (
                  <span>Add to Bag — ${selectedSneaker.price}</span>
                ) : (
                  <span>Select a Size</span>
                )}
              </button>

              <button
                onClick={() => toggleWishlist(selectedSneaker.id)}
                aria-label="Toggle Wishlist"
                className={`w-14 border flex items-center justify-center transition-colors ${
                  wishlist.includes(selectedSneaker.id)
                    ? 'border-[#ff5a00] text-[#ff5a00] bg-[#ff5a00]/10'
                    : 'border-white/15 text-zinc-300'
                }`}
              >
                <Heart
                  className="w-4 h-4"
                  fill={wishlist.includes(selectedSneaker.id) ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            {/* 11. Expandable Product Description & Material Details (Collapsed by Default) */}
            <div className="border-t border-white/10 divide-y divide-white/10">
              <div>
                <button
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === 'overview' ? null : 'overview'))
                  }
                  className="w-full py-4 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-zinc-200"
                >
                  <span>Overview & Craftsmanship</span>
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-500 transition-transform ${
                      openAccordion === 'overview' ? 'rotate-180 text-white' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'overview' && (
                  <p className="pb-4 text-xs text-zinc-400 leading-relaxed">
                    {selectedSneaker.description}
                  </p>
                )}
              </div>

              <div>
                <button
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === 'materials' ? null : 'materials'))
                  }
                  className="w-full py-4 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-zinc-200"
                >
                  <span>Materials & Construction</span>
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-500 transition-transform ${
                      openAccordion === 'materials' ? 'rotate-180 text-white' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'materials' && (
                  <ul className="pb-4 space-y-1.5 text-xs text-zinc-400">
                    {selectedSneaker.materials.map((m) => (
                      <li key={m} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-[#ff5a00]" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          DESKTOP PRODUCT SPOTLIGHT LAYOUT (>= 768px) — CLEAN & UNOBSTRUCTED
      ==================================================================== */}
      {selectedSneaker && !isMobile && (
        <>
          <div className="fixed top-0 inset-x-0 z-20">{renderNavbar(false)}</div>

          {/* Left Editorial Identity */}
          <div className="fixed left-8 lg:left-14 top-24 z-20 max-w-xs pointer-events-none">
            <button
              onClick={() => setSelectedIndex(null)}
              className="pointer-events-auto inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-zinc-400 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Wall</span>
            </button>

            <div className="text-[10px] uppercase tracking-[0.24em] text-[#ff6a00] font-medium mb-2">
              {selectedSneaker.collection}
            </div>

            <h1 className="font-display text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[0.92] text-white">
              {selectedSneaker.name}{' '}
              <span className="text-zinc-500">{selectedSneaker.series}</span>
            </h1>

            <div className="mt-4 font-display text-2xl font-bold text-white">
              ${selectedSneaker.price}
            </div>

            <div className="mt-6 flex items-center gap-2 pointer-events-auto">
              <button
                onClick={() => navigateSpotlight(-1)}
                aria-label="Previous sneaker"
                className="w-9 h-9 border border-white/10 bg-[#08080a]/70 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#ff5a00] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigateSpotlight(1)}
                aria-label="Next sneaker"
                className="w-9 h-9 border border-white/10 bg-[#08080a]/70 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#ff5a00] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Center Single-Row 3D Toolbar */}
          <div className="fixed bottom-7 left-1/2 -translate-x-1/2 z-20 w-[340px]">
            {render3DToolbar()}
          </div>

          {/* Right Clean Purchase Configurator */}
          <div className="fixed right-8 lg:right-14 top-1/2 -translate-y-1/2 z-20 w-72 lg:w-80 space-y-5">
            {/* Colourway Selector */}
            <div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] mb-2">
                <span className="text-zinc-500">Colourway</span>
                <span className="text-zinc-200">{activeColorway.name}</span>
              </div>
              <div className="flex items-center gap-2">
                {selectedSneaker.colorways.map((cw, idx) => (
                  <button
                    key={cw.name}
                    onClick={() => handleSelectColorway(selectedIndex, idx)}
                    className={`flex items-center gap-1 p-1.5 border transition-colors ${
                      activeColorwayIdx === idx
                        ? 'border-white bg-white/[0.06]'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    {cw.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="w-3.5 h-3.5 block border border-white/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] mb-2">
                <span className="text-zinc-500">Size (US)</span>
                {selectedSize && <span className="text-[#ff6a00]">US {selectedSize}</span>}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {selectedSneaker.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-2 text-xs font-semibold border transition-colors ${
                      selectedSize === sz
                        ? 'bg-white text-black border-white'
                        : 'bg-[#08080a]/80 text-zinc-300 border-white/15 hover:border-white/45'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Bag + Wishlist */}
            <div className="flex gap-2">
              <button
                disabled={!selectedSize || addedFeedback}
                onClick={handleAddToBag}
                className={`flex-1 py-3.5 text-xs font-bold uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2 ${
                  addedFeedback
                    ? 'bg-emerald-500 text-black'
                    : selectedSize
                    ? 'bg-white text-black hover:bg-[#ff5a00] hover:text-white'
                    : 'bg-white/10 text-zinc-500 cursor-not-allowed'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added</span>
                  </>
                ) : selectedSize ? (
                  <span>Add to Bag — ${selectedSneaker.price}</span>
                ) : (
                  <span>Select Size</span>
                )}
              </button>
              <button
                onClick={() => toggleWishlist(selectedSneaker.id)}
                aria-label="Toggle Wishlist"
                className={`w-12 border flex items-center justify-center transition-colors ${
                  wishlist.includes(selectedSneaker.id)
                    ? 'border-[#ff5a00] text-[#ff5a00] bg-[#ff5a00]/10'
                    : 'border-white/15 text-zinc-300 hover:border-white/40'
                }`}
              >
                <Heart
                  className="w-4 h-4"
                  fill={wishlist.includes(selectedSneaker.id) ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            {/* Collapsed-by-default Accordions */}
            <div className="border-t border-white/10 divide-y divide-white/10">
              <div>
                <button
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === 'overview' ? null : 'overview'))
                  }
                  className="w-full py-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-zinc-300 hover:text-white"
                >
                  <span>Overview</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      openAccordion === 'overview' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'overview' && (
                  <p className="pb-3 text-xs text-zinc-400 leading-relaxed">
                    {selectedSneaker.description}
                  </p>
                )}
              </div>
              <div>
                <button
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === 'materials' ? null : 'materials'))
                  }
                  className="w-full py-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-zinc-300 hover:text-white"
                >
                  <span>Materials</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      openAccordion === 'materials' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'materials' && (
                  <ul className="pb-3 space-y-1 text-xs text-zinc-400">
                    {selectedSneaker.materials.map((m) => (
                      <li key={m} className="flex items-center gap-2">
                        <span className="w-1 h-1 bg-[#ff5a00]" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* ====================================================================
          CONTRASTING CRISP WHITE SHOPPING BAG DRAWER
      ==================================================================== */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/60"
          />
          <aside className="relative z-10 w-full max-w-md h-full bg-[#f8f8fa] text-[#08080a] shadow-2xl flex flex-col">
            <div className="px-6 py-5 bg-white border-b border-zinc-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <h2 className="font-display text-lg font-bold uppercase tracking-wider">
                  Shopping Bag
                </h2>
                <span className="px-2 py-0.5 bg-[#08080a] text-white text-[11px] font-semibold">
                  {totalCartItems}
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="p-2 hover:bg-zinc-100 text-zinc-600 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {checkoutSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-4">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase">
                    Allocation Confirmed
                  </h3>
                  <p className="text-sm text-zinc-500 mt-2">
                    Demo checkout complete. No payment or shipment was made.
                  </p>
                  <button
                    onClick={() => {
                      setCheckoutSuccess(false);
                      setCartOpen(false);
                    }}
                    className="mt-7 px-6 py-3 bg-[#08080a] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#ff5a00] transition-colors"
                  >
                    Return to Showroom
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <ShoppingBag className="w-9 h-9 text-zinc-300 mb-3" />
                  <p className="text-sm font-medium text-zinc-600">Your bag is empty.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {cart.map((item, idx) => {
                    const sneaker = SNEAKERS.find((s) => s.id === item.sneakerId);
                    if (!sneaker) return null;
                    const cw = sneaker.colorways[item.colorwayIdx] || sneaker.colorways[0];
                    return (
                      <div
                        key={`${item.sneakerId}-${item.colorwayIdx}-${item.size}`}
                        className="p-4 bg-white border border-zinc-200 flex gap-4 items-center"
                      >
                        <div className="w-14 h-14 bg-[#0b0b0e] flex flex-col items-center justify-center p-1.5 shrink-0">
                          <div className="flex gap-1 mb-1">
                            {cw.swatches.map((hex) => (
                              <span
                                key={hex}
                                className="w-2.5 h-2.5 border border-white/20"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                          <span className="font-display text-[10px] font-bold text-white">
                            {sneaker.series}
                          </span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-display text-sm font-bold uppercase">
                                {sneaker.fullName}
                              </h4>
                              <p className="text-xs text-zinc-500 truncate">
                                US {item.size} · {cw.name}
                              </p>
                            </div>
                            <button
                              onClick={() =>
                                setCart((prev) => prev.filter((_, i) => i !== idx))
                              }
                              aria-label="Remove"
                              className="text-zinc-400 hover:text-red-500 p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center gap-2 border border-zinc-200 px-2 py-0.5 bg-zinc-50">
                              <button
                                onClick={() => updateCartQty(idx, -1)}
                                className="p-1 text-zinc-600 hover:text-black"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-semibold w-4 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateCartQty(idx, 1)}
                                className="p-1 text-zinc-600 hover:text-black"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-display text-sm font-bold">
                              ${sneaker.price * item.quantity}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  <div className="flex items-center gap-3 p-3.5 bg-zinc-100 text-zinc-600 text-xs">
                    <Truck className="w-4 h-4 text-[#ff5a00] shrink-0" />
                    <span>Complimentary Express Air Shipping included.</span>
                  </div>
                </div>
              )}
            </div>

            {cart.length > 0 && !checkoutSuccess && (
              <div className="p-6 bg-white border-t border-zinc-200 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-500">Subtotal</span>
                  <span className="font-display text-xl font-bold">${cartSubtotal}</span>
                </div>
                <button
                  onClick={() => {
                    setCart([]);
                    setCheckoutSuccess(true);
                  }}
                  className="w-full py-4 bg-[#08080a] hover:bg-[#ff5a00] text-white font-semibold text-xs uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Demo checkout</span>
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* ====================================================================
          WISHLIST DRAWER
      ==================================================================== */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div onClick={() => setWishlistOpen(false)} className="fixed inset-0 bg-black/60" />
          <aside className="relative z-10 w-full max-w-sm h-full bg-[#0c0d11] border-l border-white/10 text-white flex flex-col">
            <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
              <h2 className="font-display text-base font-bold uppercase tracking-wider">
                Saved ({wishlist.length})
              </h2>
              <button
                onClick={() => setWishlistOpen(false)}
                className="p-1.5 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-2.5">
              {wishlist.length === 0 ? (
                <p className="text-xs text-zinc-500 text-center mt-12">
                  No saved silhouettes yet.
                </p>
              ) : (
                wishlist.map((id) => {
                  const idx = SNEAKERS.findIndex((s) => s.id === id);
                  if (idx === -1) return null;
                  const s = SNEAKERS[idx];
                  return (
                    <div
                      key={id}
                      className="p-3.5 border border-white/10 bg-white/[0.02] flex items-center justify-between gap-3"
                    >
                      <button
                        onClick={() => {
                          setSelectedIndex(idx);
                          setSelectedSize(null);
                          setWishlistOpen(false);
                        }}
                        className="text-left flex-1"
                      >
                        <div className="font-display text-sm font-bold uppercase">
                          {s.fullName}
                        </div>
                        <div className="text-[11px] text-zinc-400">${s.price}</div>
                      </button>
                      <button
                        onClick={() => toggleWishlist(id)}
                        className="p-1.5 text-zinc-500 hover:text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </aside>
        </div>
      )}

      {/* ====================================================================
          SEARCH & CATEGORY OVERLAY
      ==================================================================== */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 flex items-start justify-center pt-20 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#0d0e12] border border-white/15 p-5"
          >
            <div className="flex items-center gap-3 pb-3 border-b border-white/10">
              <Search className="w-4 h-4 text-[#ff5a00]" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search models or colorways..."
                className="flex-1 bg-transparent text-white placeholder-zinc-500 text-sm focus:outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="p-1 text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 max-h-72 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2">
              {filteredSearchSneakers.map((sneaker) => {
                const idx = SNEAKERS.findIndex((s) => s.id === sneaker.id);
                return (
                  <button
                    key={sneaker.id}
                    onClick={() => {
                      setSelectedIndex(idx);
                      setSelectedSize(null);
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="flex items-center gap-3 p-3 border border-white/10 hover:border-[#ff5a00] transition-colors text-left"
                  >
                    <div className="flex flex-col gap-1 shrink-0">
                      {sneaker.colorways[0].swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-2.5 h-2.5 border border-white/20"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-display text-sm font-bold uppercase text-white">
                        {sneaker.fullName}
                      </div>
                      <div className="text-[11px] text-zinc-400 truncate">
                        {sneaker.colorways[0].name}
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#ff6a00]">
                      ${sneaker.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export interface SceneTransform {
  x: number;
  y: number;
  scale: number;
  rotate: number;
}

export interface SceneText {
  pos: 'left' | 'right' | 'center';
  kicker: string;
  heading: string[];
  accent: string;
  body: string;
}

export interface SceneStep {
  code: string;
  label: string;
  kitchen: SceneTransform;
  text: SceneText;
}

export const SCENE: SceneStep[] = [
  {
    code: '01',
    label: 'SHELL',
    kitchen: { x: 20, y: 3, scale: 0.74, rotate: -2.5 },
    text: {
      pos: 'left',
      kicker: 'Stage 01 · Shell',
      heading: ['A space begins', 'as ', 'nothing.'],
      accent: 'nothing.',
      body: 'Concrete deck. Steel skin. The honest volume — before anyone decides what it will be. This is where every project actually starts.',
    },
  },
  {
    code: '02',
    label: 'ENCLOSURE',
    kitchen: { x: -18, y: 0, scale: 0.8, rotate: 1.5 },
    text: {
      pos: 'right',
      kicker: 'Stage 02 · Enclosure',
      heading: ['We frame', 'the volume.'],
      accent: 'the volume.',
      body: 'Drywall, MEP routing, and the geometry of every wall. Tolerances held to half a millimetre — because finish work does not forgive sloppy framing.',
    },
  },
  {
    code: '03',
    label: 'SURFACE',
    kitchen: { x: 17, y: 2, scale: 0.8, rotate: -1.5 },
    text: {
      pos: 'left',
      kicker: 'Stage 03 · Surface',
      heading: ['Lay the', 'foundation.'],
      accent: 'foundation.',
      body: 'Floors, ceilings, first-fix lighting. The room finds its own temperature — and the warm light pools begin to suggest a future occupant.',
    },
  },
  {
    code: '04',
    label: 'JOINERY',
    kitchen: { x: -20, y: -2, scale: 0.88, rotate: 0 },
    text: {
      pos: 'right',
      kicker: 'Stage 04 · Joinery',
      heading: ['Craft the', 'cabinetry.'],
      accent: 'cabinetry.',
      body: 'Bespoke carpentry from our Dubai workshop. Italian and German cabinetry sized to the room, never to the catalogue. This is where we earn our reputation.',
    },
  },
  {
    code: '05',
    label: 'FIXTURES',
    kitchen: { x: -18, y: 1, scale: 0.84, rotate: 1.2 },
    text: {
      pos: 'right',
      kicker: 'Stage 05 · Fixtures',
      heading: ['Fit the', 'working parts.'],
      accent: 'working parts.',
      body: 'Appliances, hardware, sinks and hoods — specified for how this kitchen is actually cooked in. Every plumbing line and electrical run measured twice.',
    },
  },
  {
    code: '06',
    label: 'DETAILS',
    kitchen: { x: 21, y: -3, scale: 0.96, rotate: 0 },
    text: {
      pos: 'left',
      kicker: 'Stage 06 · Details',
      heading: ['Hand over', 'a home.'],
      accent: 'a home.',
      body: "Pendants. Books on the shelf. The small decisions that turn a built space into someone's actual place. Then we step out the door.",
    },
  },
];

/** Scene centers along the scroll progress 0..1. */
export const SCENE_CENTERS = [0.1, 0.26, 0.42, 0.58, 0.74, 0.92];

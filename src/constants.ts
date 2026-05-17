export interface LevelConfig {
  id: number;
  rings: {
    id: string;
    color: string;
    size: number; // radius
    startPos: [number, number, number];
    targetStandId: string;
  }[];
  stands: {
    id: string;
    pos: [number, number, number];
    color: string;
  }[];
}

export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    rings: [
      { id: 'r1', color: '#ff4b2b', size: 0.6, startPos: [-2, 2, 0], targetStandId: 's1' },
      { id: 'r2', color: '#2b91ff', size: 0.4, startPos: [2, 2, 0], targetStandId: 's2' },
    ],
    stands: [
      { id: 's1', pos: [-1, 0, 0], color: '#ff4b2b' },
      { id: 's2', pos: [1, 0, 0], color: '#2b91ff' },
    ],
  },
  {
    id: 2,
    rings: [
      { id: 'r1', color: '#ff4b2b', size: 0.6, startPos: [-3, 3, 0], targetStandId: 's1' },
      { id: 'r2', color: '#2b91ff', size: 0.4, startPos: [3, 3, 0], targetStandId: 's2' },
      { id: 'r3', color: '#2bff8d', size: 0.5, startPos: [-1, 4, 1], targetStandId: 's3' },
      { id: 'r4', color: '#ffd02b', size: 0.7, startPos: [1, 4, -1], targetStandId: 's4' },
    ],
    stands: [
      { id: 's1', pos: [-2, 0, 0], color: '#ff4b2b' },
      { id: 's2', pos: [-0.66, 0, 0], color: '#2b91ff' },
      { id: 's3', pos: [0.66, 0, 0], color: '#2bff8d' },
      { id: 's4', pos: [2, 0, 0], color: '#ffd02b' },
    ],
  },
  {
    id: 3,
    rings: [
      { id: 'r1', color: '#ff2b2b', size: 0.8, startPos: [-4, 5, 2], targetStandId: 's1' },
      { id: 'r2', color: '#2b5aff', size: 0.4, startPos: [4, 5, -2], targetStandId: 's2' },
      { id: 'r3', color: '#ff2be8', size: 0.6, startPos: [0, 6, 3], targetStandId: 's3' },
      { id: 'r4', color: '#2bfff0', size: 0.5, startPos: [-2, 6, -3], targetStandId: 's4' },
      { id: 'r5', color: '#ffffff', size: 1.0, startPos: [2, 7, 0], targetStandId: 's5' },
    ],
    stands: [
      { id: 's1', pos: [-3, 0, 1], color: '#ff2b2b' },
      { id: 's2', pos: [-1.5, 0, -1], color: '#2b5aff' },
      { id: 's3', pos: [0, 0, 1], color: '#ff2be8' },
      { id: 's4', pos: [1.5, 0, -1], color: '#2bfff0' },
      { id: 's5', pos: [3, 0, 1], color: '#ffffff' },
    ],
  },
];

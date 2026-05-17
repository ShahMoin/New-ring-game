import { create } from 'zustand';
import { LEVELS, LevelConfig } from '../constants';

interface RingState {
  id: string;
  position: [number, number, number];
  rotation: [number, number, number];
  isLocked: boolean;
  isHovered: boolean;
}

interface GameStore {
  currentLevelIndex: number;
  rings: Record<string, RingState>;
  moves: number;
  startTime: number | null;
  isGameWon: boolean;
  draggingRingId: string | null;
  
  initLevel: (index: number) => void;
  updateRingPos: (id: string, pos: [number, number, number]) => void;
  updateRingRotation: (id: string, rot: [number, number, number]) => void;
  lockRing: (id: string, standPos: [number, number, number]) => void;
  nextLevel: () => void;
  resetLevel: () => void;
  setHover: (id: string, hover: boolean) => void;
  setDragging: (id: string | null) => void;
}

export const useStore = create<GameStore>((set, get) => ({
  currentLevelIndex: 0,
  rings: {},
  moves: 0,
  startTime: null,
  isGameWon: false,
  draggingRingId: null,

  initLevel: (index: number) => {
    const level = LEVELS[index];
    const rings: Record<string, RingState> = {};
    level.rings.forEach(r => {
      rings[r.id] = {
        id: r.id,
        position: [...r.startPos],
        rotation: [0, 0, 0],
        isLocked: false,
        isHovered: false,
      };
    });
    set({ 
      currentLevelIndex: index, 
      rings, 
      moves: 0, 
      startTime: Date.now(),
      isGameWon: false,
      draggingRingId: null
    });
  },

  updateRingPos: (id: string, pos: [number, number, number]) => {
    set(state => ({
      rings: {
        ...state.rings,
        [id]: { ...state.rings[id], position: pos }
      }
    }));
  },

  updateRingRotation: (id: string, rot: [number, number, number]) => {
    set(state => ({
      rings: {
        ...state.rings,
        [id]: { ...state.rings[id], rotation: rot }
      }
    }));
  },

  lockRing: (id: string, standPos: [number, number, number]) => {
    set(state => {
      const newRings = {
        ...state.rings,
        [id]: { 
          ...state.rings[id], 
          position: [standPos[0], 0.1, standPos[2]] as [number, number, number], 
          isLocked: true 
        }
      };
      
      const allLocked = Object.values(newRings).every(r => r.isLocked);
      
      return {
        rings: newRings,
        moves: state.moves + 1,
        isGameWon: allLocked
      };
    });
  },

  setHover: (id: string, hover: boolean) => {
    set(state => ({
      rings: {
        ...state.rings,
        [id]: { ...state.rings[id], isHovered: hover }
      }
    }));
  },

  setDragging: (id: string | null) => {
    set({ draggingRingId: id });
  },

  nextLevel: () => {
    const nextIndex = (get().currentLevelIndex + 1) % LEVELS.length;
    get().initLevel(nextIndex);
  },

  resetLevel: () => {
    get().initLevel(get().currentLevelIndex);
  }
}));

/**
 * Scene Configuration
 * Centralized configuration for lighting, colors, and scene properties
 */

const MuseumConfig = {
  // Scene Settings
  scene: {
    rendererType: 'antialias: true; colorManagement: true; shadowMapEnabled: true; shadowMapType: basic',
    fog: 'type: linear; color: #0a0a0a; near: 1; far: 100'
  },

  // Lighting Configuration
  lighting: {
    ambient: {
      color: '#1a2838',
      intensity: 0.35
    },
    directional: {
      position: { x: 0, y: 4.8, z: -8 },
      intensity: 0.65,
      color: '#fffacd',
      shadowMapWidth: 512,
      shadowMapHeight: 512
    },
    spot: {
      intensity: 1.3,
      angle: 35,
      color: '#fffacd',
      shadowMapWidth: 256,
      shadowMapHeight: 256
    },
    point: {
      intensity: 1.0,
      distance: 8
    }
  },

  // Color Palette
  colors: {
    primary: {
      black: '#0a0a0a',
      darkGray: '#1a1a1a',
      gray: '#2a2a2a'
    },
    accent: {
      blue: '#3388dd',
      blueBright: '#4488ff',
      green: '#33dd77',
      greenBright: '#88ff44'
    },
    warm: {
      yellow: '#fffacd',
      cream: '#fff8e1',
      light: '#ffe7b8'
    }
  },

  // Environment Dimensions
  dimensions: {
    museumWidth: 18,
    museumDepth: 18,
    ceilingHeight: 5,
    wallHeight: 5,
    floorY: 0,
    ceilingY: 5
  },

  // Camera Settings
  camera: {
    position: { x: 0, y: 1.6, z: 1.5 },
    fov: 80,
    nearClip: 0.1,
    farClip: 100
  },

  // Assets
  assets: {
    paintings: {
      painting1: 'assets/tablou1.jpg',
      painting2: 'assets/tablou2.jpg',
      painting3: 'assets/tablou3.jpg',
      painting4: 'assets/tablou4.jpg',
      painting5: 'assets/tablou5.jpg'
    }
  },

  // Painting Information
  paintings: [
    {
      id: 'painting1',
      title: 'Tabloul 1',
      author: 'Marina Hrebenciuc',
      description: 'Lucrare selectata personal pentru a evidentia sensibilitatea vizuala si identitatea artistica a proiectului.'
    },
    {
      id: 'painting2',
      title: 'Tabloul 2',
      author: 'Marina Hrebenciuc',
      description: 'Tablou integrat in expozitia virtuala pentru a crea un traseu artistic coerent si personal.'
    }
  ]
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MuseumConfig;
}

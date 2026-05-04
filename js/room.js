/**
 * Room Module - 3D Scene Management
 * Handles the virtual museum room setup and scene elements
 */

class MuseumRoom {
  constructor() {
    this.scene = null;
    this.camera = null;
    this.lights = [];
    this.walls = [];
    this.paintings = [];
  }

  init() {
    this.scene = document.querySelector('a-scene');
    if (!this.scene) {
      console.error('A-Frame scene not found');
      return;
    }

    this.setupCamera();
    this.setupLighting();
    this.setupWalls();
    this.setupPaintings();
    this.setupDecorations();

    console.log('Museum room initialized');
  }

  setupCamera() {
    this.camera = document.querySelector('[camera]');
    if (!this.camera) {
      console.warn('Camera not found in scene');
    }
  }

  setupLighting() {
    // Ambient light
    const ambientLight = document.querySelector('a-light[type="ambient"]');
    if (ambientLight) {
      this.lights.push(ambientLight);
    }

    // Directional light
    const directionalLight = document.querySelector('a-light[type="directional"]');
    if (directionalLight) {
      this.lights.push(directionalLight);
    }

    // Spot lights
    const spotLights = document.querySelectorAll('a-light[type="spot"]');
    spotLights.forEach(light => this.lights.push(light));

    // Point lights
    const pointLights = document.querySelectorAll('a-light[type="point"]');
    pointLights.forEach(light => this.lights.push(light));
  }

  setupWalls() {
    // Collect wall elements
    const walls = document.querySelectorAll('a-box[color]');
    walls.forEach(wall => {
      if (wall.getAttribute('color') !== '#000000') { // Exclude black elements
        this.walls.push(wall);
      }
    });
  }

  setupPaintings() {
    // Collect painting frames
    const paintings = document.querySelectorAll('.selectable');
    paintings.forEach(painting => {
      this.paintings.push(painting);
    });
  }

  setupDecorations() {
    // Setup decorative elements like sculptures, benches, etc.
    // This could be expanded for more interactive elements
  }

  getPaintingInfo(paintingId) {
    const painting = this.paintings.find(p => p.id === paintingId);
    if (painting) {
      return {
        title: painting.getAttribute('painting-interaction').title,
        author: painting.getAttribute('painting-interaction').author,
        description: painting.getAttribute('painting-interaction').description
      };
    }
    return null;
  }
}

// Initialize room when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.museumRoom = new MuseumRoom();
  window.museumRoom.init();
});
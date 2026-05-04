/**
 * Starfield Module - Background Effects
 * Creates and manages background visual effects like starfields or particle systems
 */

class Starfield {
  constructor() {
    this.scene = null;
    this.stars = [];
    this.starCount = 100;
    this.isActive = false;
  }

  init() {
    this.scene = document.querySelector('a-scene');
    if (!this.scene) {
      console.error('A-Frame scene not found for starfield');
      return;
    }

    this.createStarfield();
    console.log('Starfield initialized');
  }

  createStarfield() {
    // Create a container for stars
    const starContainer = document.createElement('a-entity');
    starContainer.setAttribute('id', 'starfield-container');

    for (let i = 0; i < this.starCount; i++) {
      const star = this.createStar();
      starContainer.appendChild(star);
      this.stars.push(star);
    }

    this.scene.appendChild(starContainer);
  }

  createStar() {
    const star = document.createElement('a-sphere');

    // Random position in a large sphere around the scene
    const radius = 50 + Math.random() * 50;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;

    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta);
    const z = radius * Math.cos(phi);

    star.setAttribute('position', `${x} ${y} ${z}`);
    star.setAttribute('radius', 0.02 + Math.random() * 0.03);
    star.setAttribute('color', '#ffffff');
    star.setAttribute('opacity', 0.3 + Math.random() * 0.7);

    // Add subtle twinkling animation
    star.setAttribute('animation', 'property: opacity; from: 0.3; to: 1.0; dur: 2000; easing: easeInOutQuad; loop: true; dir: alternate');

    return star;
  }

  toggleStarfield() {
    const container = document.querySelector('#starfield-container');
    if (container) {
      this.isActive = !this.isActive;
      container.setAttribute('visible', this.isActive);
    }
  }

  setStarCount(count) {
    this.starCount = count;
    // Would need to recreate stars if changing count dynamically
  }

  updateStarfield() {
    // Could add dynamic updates like moving stars or changing colors
    this.stars.forEach(star => {
      // Add subtle movement or color changes
    });
  }
}

// Initialize starfield when scene is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.starfield = new Starfield();
});

document.querySelector('a-scene').addEventListener('loaded', () => {
  if (window.starfield) {
    window.starfield.init();
  }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Starfield;
}
/**
 * Painting Interaction Component
 * Handles hover and click interactions on paintings in the virtual museum
 */

AFRAME.registerComponent('painting-interaction', {
  schema: {
    title: { type: 'string', default: '' },
    author: { type: 'string', default: '' },
    description: { type: 'string', default: '' }
  },

  init: function () {
    this.isZoomed = false;

    const scale = this.el.getAttribute('scale') || { x: 1, y: 1, z: 1 };

    this.originalScale = {
      x: scale.x || 1,
      y: scale.y || 1,
      z: scale.z || 1
    };

    this.zoomScale = {
      x: this.originalScale.x * 1.6,
      y: this.originalScale.y * 1.6,
      z: this.originalScale.z * 1.6
    };

    this.el.addEventListener('click', () => {
      this.toggleZoom();
    });
  },

  toggleZoom: function () {
    this.el.removeAttribute('animation__zoom');

    if (!this.isZoomed) {

      // ZOOM IN
      this.el.setAttribute('animation__zoom', {
        property: 'scale',
        to: `${this.zoomScale.x} ${this.zoomScale.y} ${this.zoomScale.z}`,
        dur: 500,
        easing: 'easeOutQuad'
      });

      // 🔥 AURĂ
      this.el.setAttribute('material', 'emissive', '#9d721d');
      this.el.setAttribute('material', 'emissiveIntensity', 0.25);

      this.isZoomed = true;

    } else {

      // ZOOM OUT
      this.el.setAttribute('animation__zoom', {
        property: 'scale',
        to: `${this.originalScale.x} ${this.originalScale.y} ${this.originalScale.z}`,
        dur: 500,
        easing: 'easeOutQuad'
      });

      // scoatem aura
      this.el.setAttribute('material', 'emissive', '#000000');
      this.el.setAttribute('material', 'emissiveIntensity', 0);

      this.isZoomed = false;
    }
  }
});
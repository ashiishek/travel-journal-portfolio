import { trigger, state, style, animate, transition } from '@angular/animations';

export const cardAnimations = trigger('cardHover', [
  state('rest', style({
    transform: 'scale(1) translateZ(0)',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)'
  })),
  state('hover', style({
    transform: 'scale(1.03) translateZ(0)',
    boxShadow: '0 8px 15px rgba(0, 0, 0, 0.2)'
  })),
  transition('rest <=> hover', animate('200ms ease-in-out'))
]);

// Animation for scroll-triggered reveals (can be integrated with GSAP or IntersectionObserver)
// This is a basic Angular animation for demonstration; GSAP integration would be separate.
export const scrollRevealAnimation = trigger('scrollReveal', [
  state('hidden', style({
    opacity: 0,
    transform: 'translateY(20px)'
  })),
  state('visible', style({
    opacity: 1,
    transform: 'translateY(0)'
  })),
  transition('hidden => visible', animate('500ms ease-out'))
]);

import { trigger, transition, style, animate, query, group } from '@angular/animations';

export const pageAnimations = trigger('routeAnimations', [
  // Animation for when a new page enters
  transition('* => Home, * => Journey, * => Project', [
    style({ position: 'relative' }),
    query(':enter, :leave', [
      style({
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%'
      })
    ], { optional: true }),
    query(':enter', [
      style({ transform: 'rotateY(90deg)', opacity: 0 })
    ], { optional: true }),
    group([
      query(':leave', [
        animate('600ms ease-out', style({ transform: 'rotateY(0deg)', opacity: 0, position: 'absolute' }))
      ], { optional: true }),
      query(':enter', [
        animate('600ms ease-out', style({ transform: 'rotateY(0deg)', opacity: 1 }))
      ], { optional: true })
    ])
  ])
]);

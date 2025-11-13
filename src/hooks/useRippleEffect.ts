import { useRef } from 'react';

const useRippleEffect = () => {
  const createRipple = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.getBoundingClientRect().left - radius}px`;
    circle.style.top = `${event.clientY - button.getBoundingClientRect().top - radius}px`;
    circle.classList.add('ripple-effect');
    
    const rippleEffect = button.getElementsByClassName('ripple-effect')[0];
    if (rippleEffect) {
      rippleEffect.remove();
    }
    
    button.appendChild(circle);
    
    // Remove the ripple effect after animation completes
    setTimeout(() => {
      if (circle.parentNode === button) {
        button.removeChild(circle);
      }
    }, 600);
  };

  return { createRipple };
};

export default useRippleEffect;
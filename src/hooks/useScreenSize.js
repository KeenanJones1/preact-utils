import { useMediaQuery } from './useMediaQuery.js';
import { BREAKPOINTS } from '../utils/breakpoints.js';

/**
 * @param {Object} customBreakpoints
 * @returns {Object}
 */
export function useScreenSize(customBreakpoints = {}) {
  const breakpoints = { ...BREAKPOINTS, ...customBreakpoints };
  
  const isMobile = useMediaQuery(`(max-width: ${breakpoints.mobile - 1}px)`);
  const isTablet = useMediaQuery(`(min-width: ${breakpoints.mobile}px) and (max-width: ${breakpoints.tablet - 1}px)`);
  const isDesktop = useMediaQuery(`(min-width: ${breakpoints.desktop}px)`);
  
  let currentSize = 'desktop';
  if (isMobile) currentSize = 'mobile';
  else if (isTablet) currentSize = 'tablet';
  
  return {
    isMobile,
    isTablet,
    isDesktop,
    currentSize,
    breakpoints
  };
}

/**
 * @returns {string}
 */
export function useCurrentScreenSize(customBreakpoints = {}) {
  const { currentSize } = useScreenSize(customBreakpoints);
  return currentSize;
}

/**
 * @param {number} breakpoint
 * @returns {boolean}
 */
export function useIsMobile(breakpoint = BREAKPOINTS.mobile) {
  return useMediaQuery(`(max-width: ${breakpoint - 1}px)`);
}

/**
 * @param {number} breakpoint
 * @returns {boolean}
 */
export function useIsDesktop(breakpoint = BREAKPOINTS.desktop) {
  return useMediaQuery(`(min-width: ${breakpoint}px)`);
}
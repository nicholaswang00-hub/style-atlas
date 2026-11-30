/* 动效原语库 v1 —— 全库共享，只允许这三个缓动，保证手感统一 */
function clamp01(x){ return Math.max(0, Math.min(1, x)); }
function easeOutCubic(x){ x = clamp01(x); return 1 - Math.pow(1 - x, 3); }
function easeInOutCubic(x){ x = clamp01(x); return x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3) / 2; }
function linear(x){ return clamp01(x); }

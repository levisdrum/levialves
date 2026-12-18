// The studio and its hit areas share the same pixel coordinates.
export const room = { width: 1839, height: 855 };
export const monitor = { x: 1285, y: 333, width: 322, height: 112 };

export function ease(start: number, end: number, value: number) {
  const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export function projectMonitor(
  progress: number,
  viewport: { width: number; height: number; sceneWidth: number; sceneY: number }
) {
  const { width, height, sceneWidth, sceneY } = viewport;
  const ratio = sceneWidth / room.width;
  const initialWidth = monitor.width * ratio;
  const initialHeight = monitor.height * ratio;
  const startX = (monitor.x + monitor.width / 2 - room.width / 2) * ratio;
  const startY = sceneY + (monitor.y + monitor.height / 2 - room.height / 2) * ratio;
  const approach = ease(.24, .65, progress);
  const enter = ease(.65, 1, progress);

  // Pan to the screen, hold the bezel in view, then travel through the glass.
  const closeUp = Math.min(width * .82 / initialWidth, height * .79 / initialHeight);
  const full = Math.max(width / initialWidth, height / initialHeight);
  const zoom = 1 + (closeUp - 1) * approach + (full - closeUp) * enter;
  const x = startX * (1 - approach);
  const y = startY + (height / 2 - startY) * approach;
  const screenHeight = Math.min(height, initialHeight * zoom);
  const screenWidth = Math.min(width, initialWidth * zoom);

  // Leave room for the two-column gallery's title and complete first cover.
  const pageHeight = Math.min(width * .44, height);
  return {
    x, top: y - screenHeight / 2,
    panX: x - startX, panY: y - startY,
    // Once the physical display leaves the sides, only the live page needs to grow.
    roomZoom: Math.min(zoom, width * 1.14 / initialWidth),
    screenWidth, screenHeight,
    pageScale: Math.min(screenWidth / width, screenHeight / pageHeight)
  };
}

// A phone's portrait page first shows the centre of the cover through the narrow
// display. As the top bezel leaves the viewport the whole page comes into view.
export function coverOffset(center: number, visibleHeight: number) {
  return Math.max(0, center - visibleHeight / 2);
}

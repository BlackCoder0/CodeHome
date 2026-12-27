/* 船头、船尾和尾流共用航线坐标，避免逐个动画造成方向脱节。 */
(function (root) {
  const HALF_ANGLE = 19.47 * Math.PI / 180;
  const MIN_ROUTE_ANGLE = 35 * Math.PI / 180;
  const TRAVEL_SECONDS = 4.8, OPEN_SECONDS = 1.8;

  function create(width, height, vessel = {}) {
    const diagonal = Math.hypot(width, height);
    const baseLength = Math.max(62, Math.min(94, Math.min(width, height) * 0.15));
    // Scene lengths share one scale; the original models are not metre-calibrated.
    const length = baseLength * (vessel.lengthMeters || 8.8) / 8.8;
    const diagonalAngle = Math.atan2(height, width);
    const angle = Math.max(diagonalAngle, MIN_ROUTE_ANGLE);
    const direction = { x: Math.cos(angle), y: -Math.sin(angle) };
    const normal = { x: -direction.y, y: direction.x };
    const margin = baseLength * 2.1;
    // Project every corner onto the route so either a top or side exit stays fully offscreen.
    const reach = (width * direction.x + height * -direction.y) / 2 + margin;
    const start = { x: width / 2 - direction.x * reach, y: height / 2 - direction.y * reach };
    const distance = reach * 2;
    const exitExtension = distance * OPEN_SECONDS / TRAVEL_SECONDS;
    const sternOffset = vessel.stern || .48;
    const finalTip = distance - length * sternOffset + exitExtension;
    const finalSlope = Math.max(Math.tan(HALF_ANGLE), ...[[0,0],[width,0],[0,height],[width,height]].map(([x,y]) => {
      const dx = x - start.x, dy = y - start.y;
      const along = dx * direction.x + dy * direction.y;
      const across = dx * normal.x + dy * normal.y;
      return (Math.abs(across) + 36) / (finalTip - along);
    }));
    return { width, height, diagonal, length, direction, normal, start,
      sternOffset, exitExtension, finalSlope, beam: vessel.beam || .44,
      type: vessel.type || 'sailboat',
      distance,
      rotation: Math.atan2(direction.y, direction.x) * 180 / Math.PI - 90 };
  }

  function point(g, along, across = 0) {
    return { x: g.start.x + g.direction.x * along + g.normal.x * across,
      y: g.start.y + g.direction.y * along + g.normal.y * across };
  }

  function pose(g, progress) {
    const along = Math.max(0, Math.min(1, progress)) * g.distance;
    const stern = along - g.length * g.sternOffset;
    return { center: point(g, along), stern: point(g, stern), along, sternAlong: stern };
  }

  function front(g, progress, open) {
    const amount = Math.max(0, Math.min(1, open));
    const along = pose(g, progress).sternAlong + g.exitExtension * amount;
    const eased = amount * amount * (3 - 2 * amount);
    return { along, tip: point(g, along),
      slope: Math.tan(HALF_ANGLE) + (g.finalSlope - Math.tan(HALF_ANGLE)) * eased };
  }

  function halfWidth(g, behind, open, time, side, along = 0) {
    const age = Math.max(0, behind);
    const amplitude = Math.min(1, age / 65) * (1 - open * .7);
    const flutter = amplitude * (Math.sin(along * .037 - time * 1.3 + side) * 4
      + Math.sin(along * .091 + time * 1.8) * 1.8);
    const eased = open * open * (3 - 2 * open);
    const slope = Math.tan(HALF_ANGLE) + (g.finalSlope - Math.tan(HALF_ANGLE)) * eased;
    return Math.max(0, age * slope + flutter);
  }

  function boundaries(g, progress, open, time) {
    const boat = pose(g, progress);
    const wake = front(g, progress, open);
    const rear = -g.length * 2;
    const ahead = g.distance + g.diagonal;
    // 在船尾处准确加一个顶点，两侧的 V 必须从船尾收拢。
    const count = Math.max(0, Math.floor((wake.along - rear) / 20));
    const distances = Array.from({ length: count + 1 }, (_, i) => rear + i * 20);
    distances.push(wake.along, ahead);
    const edge = side => distances.map(s => {
      const gap = halfWidth(g, wake.along - s, open, time, side, s);
      return point(g, s, side * (gap > 0 ? gap : -2));
    });
    return { boat, wake, rear, ahead, distances, left: edge(-1), right: edge(1) };
  }

  function polygon(g, edge, side, rear, ahead) {
    const extent = g.diagonal * 4;
    const points = [point(g, rear, side * extent), ...edge, point(g, ahead, side * extent)];
    return `polygon(${points.map(p => `${p.x.toFixed(2)}px ${p.y.toFixed(2)}px`).join(',')})`;
  }

  const api = { create, point, pose, front, halfWidth, boundaries, polygon, HALF_ANGLE, MIN_ROUTE_ANGLE, TRAVEL_SECONDS, OPEN_SECONDS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.WakeGeometry = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

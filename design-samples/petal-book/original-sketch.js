// Distribution and tracing from src/components/LoadingCanvas.tsx (coderains.cn).
// Keep its threshold, eight-neighbour DFS and minimum five-point strokes.
export function traceOriginal(source, width, height) {
  const sampling = document.createElement('canvas');
  const ratio = Math.min(1, 1600 / width, 1080 / height);
  sampling.width = Math.max(2, Math.round(width * ratio));
  sampling.height = Math.max(2, Math.round(height * ratio));
  const sw = sampling.width, sh = sampling.height;
  const scale = sh / 1080, left = sw / 2 - 986 * scale;
  const context = sampling.getContext('2d', { willReadFrequently: true });
  context.drawImage(source, left, 0, 1920 * scale, sh);
  const data = context.getImageData(0, 0, sw, sh).data;
  const gray = new Float32Array(sw * sh);
  for (let p = 0; p < gray.length; p++) {
    const i = p * 4;
    gray[p] = data[i] * .299 + data[i + 1] * .587 + data[i + 2] * .114;
  }
  const edges = new Uint8Array(gray.length);
  for (let y = 1; y < sh - 1; y++) {
    for (let x = 1; x < sw - 1; x++) {
      const p = y * sw + x;
      edges[p] = Math.hypot(gray[p + 1] - gray[p], gray[p + sw] - gray[p]) > 30;
    }
  }
  const visited = new Uint8Array(gray.length), paths = [];
  for (let y = 1; y < sh - 1; y++) {
    for (let x = 1; x < sw - 1; x++) {
      const first = y * sw + x;
      if (!edges[first] || visited[first]) continue;
      const stack = [first], points = [];
      while (stack.length) {
        const p = stack.pop();
        if (visited[p]) continue;
        visited[p] = 1;
        const cx = p % sw, cy = Math.floor(p / sw);
        points.push([(cx - left) / scale, cy / scale]);
        for (let dx = -1; dx <= 1; dx++) {
          for (let dy = -1; dy <= 1; dy++) {
            const nx = cx + dx, ny = cy + dy;
            if (nx < 1 || nx >= sw - 1 || ny < 1 || ny >= sh - 1) continue;
            const next = ny * sw + nx;
            if (edges[next] && !visited[next]) stack.push(next);
          }
        }
      }
      if (points.length < 5) continue;

      // A DFS backtrack is a pen lift, never a line across the drawing.
      const segments = [];
      let run = [];
      function lift(){
        if(run.length>2){
          const knots = run.filter((_,i)=>i%4===0 || i===run.length-1);
          const n = knots.length-1;
          for(let i=0;i<n;i++){
            const a=knots[i], b=knots[i+1], c=knots[i+2] || b;
            const end=[(b[0]+c[0])/2,(b[1]+c[1])/2];
            const start=i ? [(a[0]+b[0])/2,(a[1]+b[1])/2] : a;
            const pressure=.35+.82*Math.sin(Math.PI*(i+.55)/n)**.6;
            segments.push({start,b,end,pressure});
          }
        }
        run=[];
      }
      for(const pt of points){
        const prev=run.at(-1);
        if(prev && Math.hypot(pt[0]-prev[0],pt[1]-prev[1])*scale>2)lift();
        run.push(pt);
      }
      lift();
      if(segments.length)paths.push(segments);
    }
  }
  return { paths, lineWidth: 1.14 / scale };
}

export function shuffleOriginal(paths) {
  const shuffled = paths.slice();
  // Unbiased full-image shuffle, with no distance, length or region preference.
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

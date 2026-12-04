export const mapColors = {
  blue: '#80c7ec',
  green: '#9adcbd',
  gold: '#e8bd79',
  red: '#f29b94',
};

const mapBackground = '#191718';

function mapLabel(context, text, x, y, tone) {
  context.font = '650 11px system-ui, sans-serif';
  const margin = context.measureText(text).width / 2 + 5;
  const center = Math.max(margin, Math.min(x, 320 - margin));
  const baseline = Math.max(10, Math.min(y, 150));
  context.strokeStyle = mapBackground;
  context.lineWidth = 3;
  context.strokeText(text, center, baseline);
  context.fillStyle = mapColors[tone];
  context.fillText(text, center, baseline);
}

export function drawNavigationMap(canvas, hint) {
  const context = canvas.getContext('2d');
  if (!context) return;

  // Draw in a 320 × 160 coordinate space at twice the display resolution.
  context.scale(2, 2);
  context.fillStyle = mapBackground;
  context.fillRect(0, 0, 320, 160);
  context.fillStyle = '#393436';
  for (let x = 12; x < 320; x += 12) {
    for (let y = 12; y < 160; y += 12) {
      context.fillRect(x, y, 1, 1);
    }
  }

  for (const edge of hint.terrain || []) {
    const [start, ...corners] = edge;
    context.beginPath();
    context.moveTo(...start);
    for (const point of corners) context.lineTo(...point);
    context.closePath();
    context.fillStyle = '#302c2e';
    context.fill();
    context.strokeStyle = '#71676a';
    context.lineWidth = 1.5;
    context.stroke();
  }

  context.fillStyle = '#393436';
  context.strokeStyle = '#807579';
  context.lineWidth = 1;
  for (const tile of hint.tiles || []) {
    context.beginPath();
    context.roundRect(...tile, 4);
    context.fill();
    context.stroke();
  }
  for (const [x, y, radius] of hint.rings || []) {
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
    context.stroke();
  }

  context.lineJoin = 'round';
  context.lineCap = 'round';
  for (const { tone, points, dashed, arrow = true, width = 3 } of hint.routes) {
    const [start, ...waypoints] = points;
    context.strokeStyle = mapColors[tone];
    context.lineWidth = width;
    context.setLineDash(dashed ? [3, 6] : []);
    context.beginPath();
    context.moveTo(...start);
    for (const waypoint of waypoints) context.lineTo(...waypoint);
    context.stroke();
    context.setLineDash([]);

    if (!arrow) continue;
    context.lineWidth = 2.4;
    const [x, y] = points.at(-1);
    const [previousX, previousY] = points.at(-2);
    const angle = Math.atan2(y - previousY, x - previousX);
    context.beginPath();
    context.moveTo(x - 8 * Math.cos(angle - Math.PI / 4), y - 8 * Math.sin(angle - Math.PI / 4));
    context.lineTo(x, y);
    context.lineTo(x - 8 * Math.cos(angle + Math.PI / 4), y - 8 * Math.sin(angle + Math.PI / 4));
    context.stroke();
  }

  context.textAlign = 'center';
  context.textBaseline = 'middle';
  for (const { at: [x, y], text, tone } of hint.labels || []) {
    mapLabel(context, text, x, y, tone);
  }
  for (const [index, { at: [x, y], tone, label }] of hint.markers.entries()) {
    context.font = 'bold 11px system-ui, sans-serif';
    context.lineWidth = 1.5;
    context.beginPath();
    context.arc(x, y, 10, 0, Math.PI * 2);
    context.fillStyle = mapBackground;
    context.fill();
    context.strokeStyle = mapColors[tone];
    context.stroke();
    context.fillStyle = mapColors[tone];
    context.fillText(index + 1, x, y + 0.5);
    if (label) mapLabel(context, label, x, y < 27 ? y + 19 : y - 16, tone);
  }
}

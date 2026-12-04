import { guideParts } from './guide-text.js';

export const mapColors = {
  blue: '#469fdd',
  green: '#57af5b',
  gold: '#e8bd79',
  red: '#ef6f6f',
};

const mapBackground = '#191718';
const labelColorVariables = {
  npc: '--strong', item: '--blue', boss: '--red', reward: '--green',
  normal: '--rarity-normal', magic: '--blue', rare: '--rarity-rare',
};

function mapLabel(context, text, x, y, tone, colors) {
  const parts = Array.from(guideParts(text), (part) => {
    const font = `${part.kind ? 700 : 650} 11px system-ui, sans-serif`;
    context.font = font;
    return { ...part, font, width: context.measureText(part.text).width };
  });
  const width = parts.reduce((total, part) => total + part.width, 0);
  const margin = width / 2 + 5;
  const center = Math.max(margin, Math.min(x, 320 - margin));
  const baseline = Math.max(10, Math.min(y, 150));
  context.strokeStyle = mapBackground;
  context.lineWidth = 3;
  let left = center - width / 2;
  for (const part of parts) {
    const middle = left + part.width / 2;
    context.font = part.font;
    context.strokeText(part.text, middle, baseline);
    context.fillStyle = colors[part.kind] || mapColors[tone];
    context.fillText(part.text, middle, baseline);
    left += part.width;
  }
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
  const style = getComputedStyle(canvas);
  const labelColors = Object.fromEntries(Object.entries(labelColorVariables).map(([kind, variable]) =>
    [kind, style.getPropertyValue(variable).trim()]));
  for (const { at: [x, y], text, tone } of hint.labels || []) {
    mapLabel(context, text, x, y, tone, labelColors);
  }
  for (const [index, { at, tone, label }] of hint.markers.entries()) {
    if (!at) continue;
    const [x, y] = at;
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
    if (label) mapLabel(context, label, x, y < 27 ? y + 19 : y - 16, tone, labelColors);
  }
}

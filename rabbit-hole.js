document.querySelectorAll('.rabbit-scene canvas').forEach(tunnel => {
tunnel.width = tunnel.height = 900;
const ink = tunnel.getContext('2d');
ink.translate(450, 450);
const sectors = 24;
const point = (ring, angle) => {
  const radius = 6 * 1.32 ** ring;
  const twist = angle * Math.PI * 2 / sectors + ring * .23;
  return [radius * Math.cos(twist), radius * Math.sin(twist)];
};
for (let ring = 0; ring < 17; ring++) {
  for (let angle = 0; angle < sectors; angle++) {
    ink.fillStyle = (ring + angle) % 2 ? '#211a4d' : '#fff4e4';
    const corners = [point(ring, angle), point(ring, angle + 1), point(ring + 1, angle + 1), point(ring + 1, angle)];
    ink.beginPath();
    ink.moveTo(...corners[0]);
    corners.slice(1).forEach(corner => ink.lineTo(...corner));
    ink.closePath();
    ink.fill();
  }
}
});
function sizeCover(image) {
  image.classList.toggle('is-vertical', image.naturalHeight > image.naturalWidth);
}
const shelf = document.querySelector('#book-slots');
shelf.addEventListener('load', event => {
  if (event.target.matches('.reserve-book img')) sizeCover(event.target);
}, true);
shelf.querySelectorAll('.reserve-book img').forEach(sizeCover);


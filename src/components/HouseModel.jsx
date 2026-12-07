import React from 'react';

// Rumah 3D dari CSS. Ukuran & warna mengikuti desain referensi.
const win = (left, top) => ({
  position: 'absolute', left, top, width: 50, height: 40, background: '#9FB3E8',
  boxShadow: 'inset 0 0 0 3px #fff,0 0 0 1px #C9CED8',
});
const wall = (left, width, background, transform) => ({
  position: 'absolute', left, top: -75, width, height: 150, background,
  boxShadow: 'inset 0 0 0 1px #C9CED8', transform,
});
const gable = (transform) => ({
  position: 'absolute', left: -100, top: -40, width: 200, height: 80, background: '#EDEFF3',
  clipPath: 'polygon(50% 0,100% 100%,0 100%)', transform,
});
const slope = (background, transform) => ({
  position: 'absolute', left: -150, top: -70, width: 300, height: 141, background, transform,
});
const d3 = { position: 'absolute', left: 0, top: 0, width: 0, height: 0, transformStyle: 'preserve-3d' };

export default function HouseModel() {
  return (
    <div data-house aria-hidden="true" className="absolute z-[3] left-1/2 top-[54%] w-0 h-0">
      <div className="absolute w-0 h-0 max-md:scale-[0.7]" style={{ perspective: 1300 }}>
        <div data-tilt style={{ ...d3, transform: 'rotateX(-18deg)' }}>
          <div data-spin style={{ ...d3, transform: 'rotateY(-35deg)' }}>
            <div data-part="base" style={{ position: 'absolute', left: -150, top: -120, width: 300, height: 240, background: '#9AA3B2', transform: 'rotateX(90deg) translateZ(-77px)' }} />
            <div data-part="wall" style={wall(-130, 260, '#FFFFFF', 'translateZ(100px)')}>
              <div style={win(30, 38)} />
              <div style={win(180, 38)} />
              <div style={{ position: 'absolute', left: 112, bottom: 0, width: 36, height: 72, background: '#1F3FB0' }} />
            </div>
            <div data-part="wall" style={wall(-130, 260, '#D5D9E1', 'rotateY(180deg) translateZ(100px)')}>
              <div style={win(40, 40)} />
              <div style={win(170, 40)} />
            </div>
            <div data-part="wall" style={wall(-100, 200, '#E3E6EC', 'rotateY(-90deg) translateZ(130px)')}>
              <div style={win(75, 40)} />
            </div>
            <div data-part="wall" style={wall(-100, 200, '#E3E6EC', 'rotateY(90deg) translateZ(130px)')}>
              <div style={win(75, 40)} />
            </div>
            <div data-roof style={d3}>
              <div data-part="roof" style={gable('translate3d(-130px,-115px,0) rotateY(90deg)')} />
              <div data-part="roof" style={gable('translate3d(130px,-115px,0) rotateY(90deg)')} />
              <div data-part="roof" style={slope('#1F3FB0', 'translate3d(0,-115px,58px) rotateX(55.4deg)')} />
              <div data-part="roof" style={slope('#17318C', 'translate3d(0,-115px,-58px) rotateX(-55.4deg)')} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

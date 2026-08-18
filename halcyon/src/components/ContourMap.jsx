import { useState } from 'react'

export default function ContourMap() {
  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, text: '' })

  function handleMouseMove(e) {
    const rect = e.currentTarget.closest('.map-card').getBoundingClientRect()
    setTooltip({
      visible: true,
      x: e.clientX - rect.left + 12,
      y: e.clientY - rect.top - 30,
      text: 'Tue · 3h 40m deep focus',
    })
  }

  function handleMouseLeave() {
    setTooltip((prev) => ({ ...prev, visible: false }))
  }

  return (
    <div className="map-card">
      <div className="map-card-label">
        <span>This week</span>
        <span>Hover a peak</span>
      </div>
      <svg viewBox="0 0 400 220" style={{ width: '100%', height: 'auto' }}>
        <path d="M0,180 Q60,150 100,170 T200,160 T300,175 T400,150 L400,220 L0,220 Z" fill="var(--accent-soft)" opacity="0.5" />
        <path
          d="M0,190 Q50,120 90,140 Q130,160 170,90 Q200,50 230,110 Q270,160 310,130 Q350,100 400,160"
          fill="none"
          stroke="var(--contour)"
          strokeWidth="2.5"
          style={{ cursor: 'pointer' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        />
        <path
          d="M0,205 Q50,150 90,165 Q130,178 170,130 Q200,100 230,145 Q270,175 310,155 Q350,135 400,175"
          fill="none"
          stroke="var(--contour)"
          strokeWidth="1.5"
          opacity="0.55"
        />
        <path
          d="M0,215 Q50,190 90,195 Q130,198 170,175 Q200,160 230,185 Q270,200 310,190 Q350,180 400,200"
          fill="none"
          stroke="var(--contour)"
          strokeWidth="1"
          opacity="0.3"
        />
      </svg>
      <div
        className="contour-tooltip"
        style={{ left: tooltip.x, top: tooltip.y, opacity: tooltip.visible ? 1 : 0 }}
      >
        {tooltip.text}
      </div>
    </div>
  )
}
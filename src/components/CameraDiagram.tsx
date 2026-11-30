import type { DiagramKind } from '@/types'

/**
 * 机位示意动画：俯视/侧视演示镜头与主体的相对运动。
 * 纯 SVG + SMIL 循环动画，运动轨迹由代码精确控制。
 */

const INK = '#47484c'
const ACCENT = '#b85c3e'
const MUTED = '#85868c'

function Subject({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y - 7} r={4} fill={INK} />
      <line x1={x} y1={y - 3} x2={x} y2={y + 8} stroke={INK} strokeWidth={2.4} />
      <line x1={x - 5} y1={y + 1} x2={x + 5} y2={y + 1} stroke={INK} strokeWidth={2.4} />
      <line x1={x} y1={y + 8} x2={x - 4} y2={y + 16} stroke={INK} strokeWidth={2.4} />
      <line x1={x} y1={y + 8} x2={x + 4} y2={y + 16} stroke={INK} strokeWidth={2.4} />
    </g>
  )
}

/** 环绕镜头：俯视图，摄影机绕主体做圆周运动，视锥始终指向中心 */
function OrbitDiagram() {
  const cx = 150
  const cy = 95
  const r = 58
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="环绕镜头俯视示意：摄影机绕主体做圆周运动">
      {/* 地面参考网格 */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={MUTED} strokeWidth={1} strokeDasharray="3 4" />
      <circle cx={cx} cy={cy} r={r + 22} fill="none" stroke={MUTED} strokeWidth={0.6} strokeDasharray="1 6" opacity={0.6} />
      {/* 主体（俯视） */}
      <circle cx={cx} cy={cy} r={6} fill={INK} />
      <circle cx={cx} cy={cy} r={10} fill="none" stroke={INK} strokeWidth={1} opacity={0.4} />
      {/* 旋转组：摄影机 + 指向中心的视锥 */}
      <g>
        <animateTransform attributeName="transform" type="rotate" from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`} dur="6s" repeatCount="indefinite" />
        <polygon points={`${cx + r},${cy} ${cx + r - 26},${cy - 15} ${cx + r - 26},${cy + 15}`} fill={ACCENT} opacity={0.22} />
        <line x1={cx + r} y1={cy} x2={cx + r - 26} y2={cy - 15} stroke={ACCENT} strokeWidth={1} opacity={0.65} />
        <line x1={cx + r} y1={cy} x2={cx + r - 26} y2={cy + 15} stroke={ACCENT} strokeWidth={1} opacity={0.65} />
        <rect x={cx + r - 6} y={cy - 5} width={12} height={10} fill={ACCENT} rx={1.5} transform={`rotate(90 ${cx + r} ${cy})`} />
      </g>
      <text x={cx} y={cy + 26} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT</text>
      <text x={cx} y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">TOP VIEW · 360° ORBIT</text>
    </svg>
  )
}

/** 低角度仰拍：侧视图，机位贴近地面，视锥从平视逐渐上扬 */
function LowAngleDiagram() {
  const camX = 62
  const camY = 150
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="低角度仰拍侧视示意：机位低于主体，视锥向上扬起">
      <line x1="16" y1={camY + 10} x2="284" y2={camY + 10} stroke={INK} strokeWidth={1.6} />
      {/* 远处天空参考线 */}
      <line x1="16" y1="34" x2="284" y2="34" stroke={MUTED} strokeWidth={0.7} strokeDasharray="2 5" opacity={0.7} />
      <Subject x={238} y={camY - 18} />
      <text x={238} y={camY + 28} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT</text>
      {/* 摄影机 */}
      <rect x={camX - 10} y={camY - 6} width={20} height={13} fill={ACCENT} rx={2} />
      <circle cx={camX} cy={camY + 9} r={3.4} fill={INK} />
      {/* 上扬视锥：绕机位从 12° 摆动到 42° */}
      <g transform={`translate(${camX} ${camY})`}>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-12; -42; -12" dur="3.2s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <polygon points="0,0 118,-40 118,28" fill={ACCENT} opacity={0.18} />
          <line x1="0" y1="0" x2="118" y2="-40" stroke={ACCENT} strokeWidth={1.2} opacity={0.7} />
          <line x1="0" y1="0" x2="118" y2="28" stroke={ACCENT} strokeWidth={1.2} opacity={0.7} />
        </g>
      </g>
      <text x={camX} y={camY + 28} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">CAMERA ↓</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SIDE VIEW · TILT UP</text>
    </svg>
  )
}

/** 推轨变焦：侧视图，摄影机向主体推进，同时视锥反向张大，背景山体放大 */
function DollyZoomDiagram() {
  const groundY = 160
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="推轨变焦侧视示意：摄影机推进同时变焦拉宽，背景放大">
      <line x1="16" y1={groundY} x2="284" y2={groundY} stroke={INK} strokeWidth={1.6} />
      {/* 背景山体：随变焦放大 */}
      <g transform={`translate(232 ${groundY})`}>
        <g>
          <animateTransform attributeName="transform" type="scale" values="1; 1.45; 1" dur="3.6s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <polygon points="-58,0 -22,-64 8,0" fill={MUTED} opacity={0.32} />
          <polygon points="-16,0 18,-44 48,0" fill={MUTED} opacity={0.22} />
        </g>
      </g>
      {/* 主体：大小保持不变 */}
      <Subject x={196} y={groundY - 30} />
      <text x={196} y={groundY + 16} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT =</text>
      {/* 摄影机：向主体推进 */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 56 0; 0 0" dur="3.6s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <rect x="46" y={groundY - 22} width={22} height={14} fill={ACCENT} rx={2} />
        <circle cx="57" cy={groundY - 5} r={3.4} fill={INK} />
        {/* 视锥：随推进反向张大（变焦拉宽） */}
        <g transform={`translate(68 ${groundY - 15})`}>
          <line x1="0" y1="0" x2="110" y2="-30" stroke={ACCENT} strokeWidth={1.2} opacity={0.7}>
            <animate attributeName="y2" values="-16;-34;-16" dur="3.6s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          </line>
          <line x1="0" y1="0" x2="110" y2="20" stroke={ACCENT} strokeWidth={1.2} opacity={0.7}>
            <animate attributeName="y2" values="10;26;10" dur="3.6s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          </line>
          <polygon points="0,0 110,-16 110,10" fill={ACCENT} opacity={0.14}>
            <animate attributeName="points" values="0,0 110,-16 110,10; 0,0 110,-34 110,26; 0,0 110,-16 110,10" dur="3.6s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          </polygon>
        </g>
      </g>
      <text x="70" y={groundY + 16} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">DOLLY →</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">DOLLY IN + ZOOM OUT</text>
    </svg>
  )
}

/** 大远景：侧视，远景群山 + 广角视锥，摄影机缓慢推进 */
function EstablishingDiagram() {
  const groundY = 150
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="大远景侧视示意：广角视锥覆盖辽阔场景">
      <polygon points="40,150 110,60 170,150" fill={MUTED} opacity={0.25} />
      <polygon points="140,150 215,45 285,150" fill={MUTED} opacity={0.18} />
      <line x1="16" y1={groundY} x2="284" y2={groundY} stroke={INK} strokeWidth={1.6} />
      {/* 远景中的小人 */}
      <g>
        <circle cx={236} cy={groundY - 12} r={2.6} fill={INK} />
        <line x1={236} y1={groundY - 9} x2={236} y2={groundY - 2} stroke={INK} strokeWidth={1.6} />
        <line x1={236} y1={groundY - 2} x2={233} y2={groundY + 3} stroke={INK} strokeWidth={1.6} />
        <line x1={236} y1={groundY - 2} x2={239} y2={groundY + 3} stroke={INK} strokeWidth={1.6} />
      </g>
      {/* 摄影机缓慢推进 */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 18 0; 0 0" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <rect x="34" y={groundY - 24} width={20} height={12} fill={ACCENT} rx={2} />
        <circle cx="44" cy={groundY - 9} r={3} fill={INK} />
        <polygon points="54,132 240,58 240,146" fill={ACCENT} opacity={0.14} />
        <line x1="54" y1="132" x2="240" y2="58" stroke={ACCENT} strokeWidth={1} opacity={0.6} />
        <line x1="54" y1="132" x2="240" y2="146" stroke={ACCENT} strokeWidth={1} opacity={0.6} />
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">WIDE FOV · SLOW PUSH-IN</text>
    </svg>
  )
}

/** 特写：侧视，摄影机贴近主体面部，窄视锥 */
function CloseupDiagram() {
  const cy = 100
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="特写侧视示意：摄影机贴近主体，窄视锥只取面部">
      {/* 主体头部（大） */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 0 -2; 0 0" dur="2.4s" repeatCount="indefinite" />
        <circle cx={215} cy={cy} r={34} fill="none" stroke={INK} strokeWidth={2} />
        <circle cx={204} cy={cy - 8} r={3.4} fill={INK} />
        <path d={`M 200 ${cy + 12} Q 215 ${cy + 20} 230 ${cy + 12}`} stroke={INK} strokeWidth={2} fill="none" />
      </g>
      {/* 虚化背景块 */}
      <rect x="252" y="30" width="34" height="120" fill={MUTED} opacity={0.14} rx={6} />
      <rect x="258" y="48" width="26" height="90" fill={MUTED} opacity={0.1} rx={6} />
      {/* 摄影机（近） */}
      <rect x="86" y={cy - 10} width={22} height={14} fill={ACCENT} rx={2} />
      <circle cx="97" cy={cy + 8} r={3.2} fill={INK} />
      <polygon points={`108,${cy - 3} 176,${cy - 26} 176,${cy + 22}`} fill={ACCENT} opacity={0.16} />
      <line x1="108" y1={cy - 3} x2="176" y2={cy - 26} stroke={ACCENT} strokeWidth={1} opacity={0.65} />
      <line x1="108" y1={cy - 3} x2="176" y2={cy + 22} stroke={ACCENT} strokeWidth={1} opacity={0.65} />
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">TIGHT FOV · SHALLOW DOF</text>
    </svg>
  )
}

/** 荷兰角：正视，整个场景绕中心缓慢倾斜摇摆 */
function DutchDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="荷兰角正视示意：整个画面逐渐倾斜">
      {/* 外框：画幅 */}
      <rect x="30" y="24" width="240" height="140" fill="none" stroke={INK} strokeWidth={1.4} />
      {/* 倾斜的世界 */}
      <g>
        <animateTransform attributeName="transform" type="rotate" values="0 150 95; -18 150 95; -18 150 95; 0 150 95" keyTimes="0; 0.35; 0.65; 1" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0 0 1 1; 0.4 0 0.6 1" />
        <line x1="-40" y1="128" x2="340" y2="128" stroke={MUTED} strokeWidth={1.4} strokeDasharray="6 4" />
        <Subject x={150} y={108} />
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">FRAME TILTS · HORIZON OFF-AXIS</text>
      <text x="150" y="178" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">FRAME STAYS LEVEL</text>
    </svg>
  )
}

/** 手持跟拍：俯视，摄影机与人同向移动，摄影机轨迹带抖动 */
function HandheldDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="手持跟拍俯视示意：摄影机跟随主体移动并自然晃动">
      {/* 路径 */}
      <line x1="30" y1="70" x2="270" y2="70" stroke={MUTED} strokeWidth={1} strokeDasharray="3 5" />
      <line x1="30" y1="130" x2="270" y2="130" stroke={MUTED} strokeWidth={1} strokeDasharray="3 5" opacity={0.5} />
      {/* 行走的主体 */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 150 0; 0 0" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <circle cx="60" cy="70" r={6} fill={INK} />
        <text x="60" y="52" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT →</text>
      </g>
      {/* 跟随的摄影机：同步平移 + 高频抖动 */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 150 0; 0 0" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0; 2 -3; -2 2; 1.6 -1.4; 0 0" dur="0.5s" repeatCount="indefinite" />
          <rect x="52" y="122" width={16} height={11} fill={ACCENT} rx={2} />
          <polygon points="60,122 48,84 72,84" fill={ACCENT} opacity={0.18} />
        </g>
        <text x="60" y="152" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">CAM →</text>
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">TOP VIEW · FOLLOW + SHAKE</text>
    </svg>
  )
}

/** 慢动作：侧视，飘落物极慢下落 + 主体缓慢转身 */
function SlowmoDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="慢动作示意：时间被拉伸，落叶与动作都极缓慢">
      <line x1="16" y1="158" x2="284" y2="158" stroke={INK} strokeWidth={1.6} />
      {/* 缓慢转身的主体 */}
      <g transform="translate(150 130)">
        <g>
          <animateTransform attributeName="transform" type="scale" values="1 1; 0.25 1; 1 1" dur="7s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <circle cx={0} cy={-34} r={7} fill={INK} />
          <line x1={0} y1={-27} x2={0} y2={-6} stroke={INK} strokeWidth={3} />
          <line x1={-9} y1={-20} x2={9} y2={-20} stroke={INK} strokeWidth={3} />
          <line x1={0} y1={-6} x2={-7} y2={12} stroke={INK} strokeWidth={3} />
          <line x1={0} y1={-6} x2={7} y2={12} stroke={INK} strokeWidth={3} />
        </g>
      </g>
      {/* 极慢飘落的叶子 */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; -26 108" dur="9s" repeatCount="indefinite" />
        <ellipse cx="220" cy="40" rx="7" ry="3.4" fill={ACCENT} opacity={0.75}>
          <animateTransform attributeName="transform" type="rotate" values="0 220 40; 360 220 40" dur="4s" repeatCount="indefinite" />
        </ellipse>
      </g>
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 20 96" dur="11s" repeatCount="indefinite" />
        <ellipse cx="90" cy="50" rx="6" ry="3" fill={ACCENT} opacity={0.5} />
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">TIME STRETCHED · 120FPS</text>
    </svg>
  )
}

/** 子弹时间：俯视，主体冻结，摄影机沿弧线绕行 270° 后停住回退 */
function BulletTimeDiagram() {
  const cx = 150
  const cy = 95
  const r = 58
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="子弹时间俯视示意：主体冻结，摄影机绕行弧线">
      <path d={`M ${cx + r} ${cy} A ${r} ${r} 0 1 1 ${cx} ${cy - r}`} fill="none" stroke={MUTED} strokeWidth={1} strokeDasharray="3 4" />
      {/* 冻结的主体 + 静止尘埃 */}
      <circle cx={cx} cy={cy} r={6} fill={INK} />
      <circle cx={cx - 18} cy={cy - 12} r={1.6} fill={MUTED} />
      <circle cx={cx + 14} cy={cy - 20} r={1.6} fill={MUTED} />
      <circle cx={cx + 20} cy={cy + 10} r={1.6} fill={MUTED} />
      <circle cx={cx - 12} cy={cy + 16} r={1.6} fill={MUTED} />
      <text x={cx} y={cy + 28} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">FROZEN ❄</text>
      {/* 摄影机：绕弧 270° 往返 */}
      <g>
        <animateTransform attributeName="transform" type="rotate" values={`0 ${cx} ${cy}; 270 ${cx} ${cy}; 0 ${cx} ${cy}`} dur="6.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <polygon points={`${cx + r},${cy} ${cx + r - 26},${cy - 15} ${cx + r - 26},${cy + 15}`} fill={ACCENT} opacity={0.22} />
        <rect x={cx + r - 6} y={cy - 5} width={12} height={10} fill={ACCENT} rx={1.5} transform={`rotate(90 ${cx + r} ${cy})`} />
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">TIME FROZEN · CAMERA ARCS</text>
    </svg>
  )
}

/** 延时摄影：固定机位，太阳快速划过天空，山影扫动 */
function TimelapseDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="延时摄影示意：固定机位，日月快速划过，光影扫过大地">
      <polygon points="60,150 130,70 195,150" fill={MUTED} opacity={0.25} />
      <polygon points="150,150 225,55 292,150" fill={MUTED} opacity={0.18} />
      <line x1="16" y1="150" x2="284" y2="150" stroke={INK} strokeWidth={1.6} />
      {/* 扫动的山影 */}
      <polygon points="130,150 195,150 162,96" fill={INK} opacity={0.2}>
        <animateTransform attributeName="transform" type="skewX" values="-30; 30; -30" dur="4s" repeatCount="indefinite" />
      </polygon>
      {/* 太阳弧线快速移动 */}
      <g>
        <animateMotion dur="4s" repeatCount="indefinite" path="M 30 130 Q 150 -30 270 130" />
        <circle r={8} fill={ACCENT} />
        <circle r={12} fill="none" stroke={ACCENT} strokeWidth={1} opacity={0.4} />
      </g>
      {/* 固定摄影机 */}
      <rect x="24" y="128" width={18} height={12} fill={INK} rx={2} />
      <circle cx="33" cy="143" r={3} fill={INK} />
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">LOCKED CAMERA · TIME ACCELERATED</text>
    </svg>
  )
}

/** 对称构图：正视走廊，中轴线 + 两侧镜像树，主体向镜头走来逐渐变大 */
function SymmetryDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="对称构图正视示意：中轴线镜像，主体居中向镜头靠近">
      {/* 中轴线 */}
      <line x1="150" y1="26" x2="150" y2="164" stroke={ACCENT} strokeWidth={1} strokeDasharray="4 4" opacity={0.7} />
      {/* 镜像元素 */}
      {[70, 110].map((y, i) => (
        <g key={y}>
          <polygon points={`${96 - i * 8},${y + 30} ${116 - i * 8},${y - 14} ${136 - i * 8},${y + 30}`} fill={MUTED} opacity={0.35 - i * 0.1} />
          <polygon points={`${164 + i * 8},${y + 30} ${184 + i * 8},${y - 14} ${204 + i * 8},${y + 30}`} fill={MUTED} opacity={0.35 - i * 0.1} />
        </g>
      ))}
      <line x1="96" y1="100" x2="30" y2="164" stroke={MUTED} strokeWidth={1} opacity={0.5} />
      <line x1="204" y1="100" x2="270" y2="164" stroke={MUTED} strokeWidth={1} opacity={0.5} />
      {/* 走近的主体 */}
      <g transform="translate(150 148)">
        <g>
          <animateTransform attributeName="transform" type="scale" values="0.55; 1.05; 0.55" dur="4.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <circle cx={0} cy={-26} r={6} fill={INK} />
          <line x1={0} y1={-20} x2={0} y2={-2} stroke={INK} strokeWidth={2.6} />
          <line x1={-7} y1={-14} x2={7} y2={-14} stroke={INK} strokeWidth={2.6} />
          <line x1={0} y1={-2} x2={-5} y2={12} stroke={INK} strokeWidth={2.6} />
          <line x1={0} y1={-2} x2={5} y2={12} stroke={INK} strokeWidth={2.6} />
        </g>
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">CENTER AXIS · MIRRORED</text>
    </svg>
  )
}

/** 框架构图：正视，前景拱门作画框，视线缓推穿过拱门 */
function FrameDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="框架构图正视示意：前景拱门形成画中画，镜头缓推">
      {/* 框内世界（缓推放大） */}
      <g transform="translate(150 95)">
        <g>
          <animateTransform attributeName="transform" type="scale" values="1; 1.18; 1" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <circle cx="0" cy="-58" r={14} fill={ACCENT} opacity={0.35} />
          <polygon points="-52,60 -16,6 20,60" fill={MUTED} opacity={0.3} />
          <polygon points="0,60 34,16 66,60" fill={MUTED} opacity={0.22} />
          <g transform="translate(6 42)">
            <circle cx={0} cy={-10} r={3.4} fill={INK} />
            <line x1={0} y1={-6} x2={0} y2={4} stroke={INK} strokeWidth={1.8} />
            <line x1={0} y1={4} x2={-3} y2={11} stroke={INK} strokeWidth={1.8} />
            <line x1={0} y1={4} x2={3} y2={11} stroke={INK} strokeWidth={1.8} />
          </g>
        </g>
      </g>
      {/* 前景拱门（画框） */}
      <path d="M 30 190 L 30 70 Q 150 -20 270 70 L 270 190 L 236 190 L 236 84 Q 150 26 64 84 L 64 190 Z" fill={INK} opacity={0.85} fillRule="evenodd" />
      <text x="150" y="184" textAnchor="middle" fontSize={9} fill="#f6f6f3" fontFamily="JetBrains Mono, monospace">FOREGROUND FRAME · PUSH THROUGH</text>
    </svg>
  )
}

/** 鸟瞰俯拍：俯视图，摄影机垂直悬停于主体头顶，等高线圈扩张模拟持续爬升 */
function TopdownDiagram() {
  const cx = 150
  const cy = 100
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="鸟瞰俯拍俯视示意：摄影机垂直于主体头顶，持续爬升">
      {/* 地图等高线：随爬升向外扩张 */}
      <g transform={`translate(${cx} ${cy})`}>
        <g>
          <animateTransform attributeName="transform" type="scale" values="1; 1.32; 1" dur="4.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <circle cx={0} cy={0} r={26} fill="none" stroke={MUTED} strokeWidth={1} strokeDasharray="3 4" />
          <circle cx={0} cy={0} r={48} fill="none" stroke={MUTED} strokeWidth={0.9} strokeDasharray="3 5" opacity={0.8} />
          <circle cx={0} cy={0} r={72} fill="none" stroke={MUTED} strokeWidth={0.8} strokeDasharray="2 6" opacity={0.6} />
          <circle cx={0} cy={0} r={98} fill="none" stroke={MUTED} strokeWidth={0.7} strokeDasharray="2 7" opacity={0.4} />
        </g>
      </g>
      {/* 主体（俯视） */}
      <circle cx={cx} cy={cy} r={6} fill={INK} />
      <line x1={cx - 12} y1={cy} x2={cx - 7} y2={cy} stroke={INK} strokeWidth={1.4} />
      <line x1={cx + 7} y1={cy} x2={cx + 12} y2={cy} stroke={INK} strokeWidth={1.4} />
      <line x1={cx} y1={cy - 12} x2={cx} y2={cy - 7} stroke={INK} strokeWidth={1.4} />
      <line x1={cx} y1={cy + 7} x2={cx} y2={cy + 12} stroke={INK} strokeWidth={1.4} />
      {/* 垂直爬升箭头 */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 0 -14; 0 0" dur="4.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <line x1="248" y1="132" x2="248" y2="72" stroke={ACCENT} strokeWidth={1.6} />
        <polygon points="248,62 243,74 253,74" fill={ACCENT} />
      </g>
      <text x="262" y="104" fontSize={9} fill={ACCENT} fontFamily="JetBrains Mono, monospace">ALT</text>
      {/* 摄影机：垂直俯视主体 */}
      <rect x={cx - 12} y="30" width={24} height={14} fill={ACCENT} rx={2} />
      <circle cx={cx} cy="49" r={3.4} fill={INK} />
      <polygon points={`${cx},48 ${cx - 13},${cy - 8} ${cx + 13},${cy - 8}`} fill={ACCENT} opacity={0.16} />
      <line x1={cx} y1="48" x2={cx - 13} y2={cy - 8} stroke={ACCENT} strokeWidth={1} opacity={0.6} />
      <line x1={cx} y1="48" x2={cx + 13} y2={cy - 8} stroke={ACCENT} strokeWidth={1} opacity={0.6} />
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">TOP VIEW · DIRECTLY OVERHEAD</text>
      <text x="150" y="180" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">MAP RINGS EXPAND = CLIMBING</text>
    </svg>
  )
}

/** 横移跟拍：俯视，摄影机与主体平行横移，视锥侧指 */
function TruckDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="横移跟拍俯视示意：摄影机与主体平行移动">
      <line x1="30" y1="66" x2="270" y2="66" stroke={MUTED} strokeWidth={1} strokeDasharray="3 5" />
      <line x1="30" y1="124" x2="270" y2="124" stroke={MUTED} strokeWidth={1} strokeDasharray="3 5" opacity={0.6} />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 150 0; 0 0" dur="4.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <circle cx="60" cy="66" r={6} fill={INK} />
        <text x="60" y="50" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT →</text>
      </g>
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 150 0; 0 0" dur="4.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <rect x="52" y="118" width={16} height={11} fill={ACCENT} rx={2} />
        <polygon points="60,118 48,76 72,76" fill={ACCENT} opacity={0.18} />
        <text x="60" y="146" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">TRUCK →</text>
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">TOP VIEW · LATERAL TRACK</text>
    </svg>
  )
}

/** 升降摇臂：侧视，摄影机沿摇臂弧线自高空降下再升起 */
function CraneDiagram() {
  const groundY = 154
  const arc = 'M 52 44 Q 96 30 150 62 Q 196 90 218 112'
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="升降摇臂侧视示意：摄影机沿弧线自高空降下">
      <line x1="16" y1={groundY} x2="284" y2={groundY} stroke={INK} strokeWidth={1.6} />
      <polygon points="196,154 232,92 268,154" fill={MUTED} opacity={0.25} />
      <Subject x={222} y={groundY - 22} />
      <text x="222" y={groundY + 16} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT</text>
      <path d={arc} fill="none" stroke={MUTED} strokeWidth={1} strokeDasharray="3 4" />
      <g>
        <animateMotion dur="4.5s" repeatCount="indefinite" path={arc} keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <rect x={-10} y={-7} width={20} height={13} fill={ACCENT} rx={2} />
        <polygon points="10,0 36,-10 36,10" fill={ACCENT} opacity={0.2} />
      </g>
      <line x1="52" y1="44" x2="52" y2={groundY} stroke={MUTED} strokeWidth={1.4} />
      <text x="52" y={groundY + 16} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">JIB</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">JIB ARM · DESCEND</text>
    </svg>
  )
}

/** 变焦推拉：同心画框向中心收放，空间被压成隧道 */
function ZoomDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="变焦推拉示意：画框向中心收缩">
      <g transform="translate(150 96)">
        <circle cx={0} cy={-4} r={5} fill={INK} />
        <line x1={0} y1="1" x2={0} y2="14" stroke={INK} strokeWidth={2.2} />
      </g>
      {[0, 1, 2].map(i => (
        <g key={i} transform="translate(150 96)">
          <g>
            <animateTransform attributeName="transform" type="scale" values={`${1 + i * 0.28} ${1 + i * 0.28}; ${0.72 + i * 0.2} ${0.72 + i * 0.2}; ${1 + i * 0.28} ${1 + i * 0.28}`} dur="4s" begin={`${i * 0.35}s`} repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
            <rect x={-100} y={-64} width={200} height={128} fill="none" stroke={ACCENT} strokeWidth={1} opacity={0.55 - i * 0.15} />
          </g>
        </g>
      ))}
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">ZOOM · SPACE COMPRESSED</text>
    </svg>
  )
}

/** FPV穿越：俯视图，第一人称机位贴地沿山径全速穿梭，左右压弯 */
function FpvDiagram() {
  const path = 'M 36 150 C 80 150 84 96 130 96 C 176 96 178 52 224 52 C 252 52 258 74 270 84'
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="FPV穿越俯视示意：第一人称贴地疾飞，沿山径压弯穿梭">
      {/* 山径 */}
      <path d={path} fill="none" stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 5" />
      {/* 终点主体 */}
      <circle cx="270" cy="84" r={5.5} fill={INK} />
      <text x="270" y="68" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT</text>
      {/* FPV 机位：沿路径全速飞行，视锥朝前 */}
      <g>
        <animateMotion dur="3.2s" repeatCount="indefinite" rotate="auto" path={path} />
        <rect x={-8} y={-6} width={16} height={11} fill={ACCENT} rx={2} />
        <polygon points="10,0 40,-11 40,11" fill={ACCENT} opacity={0.2} />
        <line x1="10" y1="0" x2="40" y2="-11" stroke={ACCENT} strokeWidth={1} opacity={0.65} />
        <line x1="10" y1="0" x2="40" y2="11" stroke={ACCENT} strokeWidth={1} opacity={0.65} />
        {/* 速度线 */}
        <line x1="-14" y1="-3" x2="-26" y2="-3" stroke={ACCENT} strokeWidth={1.2} opacity={0.55} />
        <line x1="-12" y1="2" x2="-22" y2="2" stroke={ACCENT} strokeWidth={1.2} opacity={0.4} />
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">FPV · LOW + FULL SPEED</text>
    </svg>
  )
}

/** 长焦压缩：侧视，摄影机退远取窄视角，主体身后山脊层被挤压紧贴 */
function TelephotoDiagram() {
  const groundY = 152
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="长焦压缩侧视示意：远端窄视锥，多层山脊被压缩在同一平面">
      <line x1="16" y1={groundY} x2="284" y2={groundY} stroke={INK} strokeWidth={1.6} />
      {/* 被压缩的山脊层：紧紧叠在主体身后 */}
      <g>
        {[0, 1, 2, 3, 4].map(i => (
          <polygon key={i} points={`${236 + i * 9},${groundY} ${244 + i * 9},${groundY - 26 - (i % 2) * 8} ${254 + i * 9},${groundY}`} fill={MUTED} opacity={0.34 - i * 0.05} />
        ))}
        <text x="252" y="44" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">LAYERS SQUEEZED →</text>
      </g>
      {/* 主体：缓慢转身抬手 */}
      <g transform="translate(214 0)">
        <g>
          <animateTransform attributeName="transform" type="rotate" values="0 0 0; 6 0 0; 0 0 0" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <circle cx={0} cy={groundY - 34} r={4.6} fill={INK} />
          <line x1={0} y1={groundY - 29} x2={0} y2={groundY - 8} stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1={groundY - 8} x2={-4} y2={groundY + 6} stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1={groundY - 8} x2={4} y2={groundY + 6} stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1={groundY - 24} x2={9} y2={groundY - 36} stroke={INK} strokeWidth={2.2} />
        </g>
      </g>
      <text x="214" y={groundY + 16} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT</text>
      {/* 远端摄影机：窄视锥（长焦），镜头呼吸 */}
      <g transform="translate(42 0)">
        <g>
          <animateTransform attributeName="transform" type="rotate" values="0 0 0; 1.2 0 0; 0 0 0" dur="3s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <rect x={-11} y={groundY - 20} width={22} height={13} fill={ACCENT} rx={2} />
          <circle cx={0} cy={groundY - 3} r={3.4} fill={INK} />
          <polygon points={`11,${groundY - 14} 168,${groundY - 34} 168,${groundY - 6}`} fill={ACCENT} opacity={0.16} />
          <line x1="11" y1={groundY - 14} x2="168" y2={groundY - 34} stroke={ACCENT} strokeWidth={1.1} opacity={0.7} />
          <line x1="11" y1={groundY - 14} x2="168" y2={groundY - 6} stroke={ACCENT} strokeWidth={1.1} opacity={0.7} />
        </g>
      </g>
      <text x="42" y={groundY + 16} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">CAMERA ↓</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SIDE VIEW · DEPTH COMPRESSED</text>
    </svg>
  )
}

/** 甩镜：正视，景物高速横甩拖影后骤然锁死居中 */
function WhippanDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="甩镜正视示意：画面高速横扫后锁死">
      {/* 画幅框 */}
      <rect x="30" y="26" width="240" height="138" fill="none" stroke={INK} strokeWidth={1.4} />
      {/* 横扫的景物 */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="150 0; -150 0; -150 0; 0 0" keyTimes="0; 0.3; 0.62; 1" dur="3.6s" repeatCount="indefinite" calcMode="spline" keySplines="0.3 0 0.7 1; 0 0 1 1; 0.3 0 0.3 1" />
        <line x1="-60" y1="120" x2="420" y2="120" stroke={MUTED} strokeWidth={1.4} strokeDasharray="6 4" />
        <polygon points="30,120 90,60 150,120" fill={MUTED} opacity={0.3} />
        <polygon points="150,120 220,48 290,120" fill={MUTED} opacity={0.22} />
        <g transform="translate(150 104)">
          <circle cx={0} cy={-16} r={4} fill={INK} />
          <line x1={0} y1={-12} x2={0} y2={4} stroke={INK} strokeWidth={2.2} />
          <line x1={0} y1={4} x2={-4} y2={14} stroke={INK} strokeWidth={2.2} />
          <line x1={0} y1={4} x2={4} y2={14} stroke={INK} strokeWidth={2.2} />
        </g>
      </g>
      {/* 甩动期的水平拖影 */}
      <g opacity="0">
        <animate attributeName="opacity" values="0.75; 0; 0; 0" keyTimes="0; 0.3; 0.62; 1" dur="3.6s" repeatCount="indefinite" />
        {[44, 66, 108, 130].map(y => (
          <line key={y} x1="40" y1={y} x2="260" y2={y} stroke={ACCENT} strokeWidth={1.4} opacity={0.4} />
        ))}
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">WHIP PAN · STREAKS → LOCK</text>
      <text x="150" y="180" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SNAPS ON SUBJECT</text>
    </svg>
  )
}

/** 主观视角：侧视，摄影机嵌在主体眼位，视锥随呼吸轻微晃动 */
function PovDiagram() {
  const headX = 150
  const eyeY = 74
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="主观视角侧视示意：镜头位于主体眼位，随呼吸轻晃">
      <line x1="16" y1="158" x2="284" y2="158" stroke={INK} strokeWidth={1.6} />
      {/* 主体轮廓（侧面） */}
      <g>
        {/* 呼吸起伏 */}
        <animateTransform attributeName="transform" type="translate" values="0 0; 0 -2.4; 0 0" dur="2.8s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <circle cx={headX} cy="64" r={15} fill="none" stroke={INK} strokeWidth={2} />
        {/* 身体 */}
        <line x1={headX} y1="79" x2={headX} y2="124" stroke={INK} strokeWidth={2.6} />
        <line x1={headX} y1="92" x2={headX - 12} y2="112" stroke={INK} strokeWidth={2.4} />
        <line x1={headX} y1="92" x2={headX + 12} y2="112" stroke={INK} strokeWidth={2.4} />
        <line x1={headX} y1="124" x2={headX - 8} y2="152" stroke={INK} strokeWidth={2.6} />
        <line x1={headX} y1="124" x2={headX + 8} y2="152" stroke={INK} strokeWidth={2.6} />
      </g>
      {/* 眼位摄影机 + 视锥：随呼吸轻晃 */}
      <g transform={`translate(${headX + 10} ${eyeY})`}>
        <g>
          <animateTransform attributeName="transform" type="rotate" values="0 0 0; 2.2 0 0; -1.6 0 0; 0 0 0" keyTimes="0; 0.35; 0.7; 1" dur="2.8s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1; 0.4 0 0.6 1" />
          <rect x={-5} y={-5} width={11} height={9} fill={ACCENT} rx={1.5} />
          <polygon points="6,0 118,-32 118,30" fill={ACCENT} opacity={0.16} />
          <line x1="6" y1="0" x2="118" y2="-32" stroke={ACCENT} strokeWidth={1.1} opacity={0.65} />
          <line x1="6" y1="0" x2="118" y2="30" stroke={ACCENT} strokeWidth={1.1} opacity={0.65} />
        </g>
      </g>
      <text x={headX + 26} y="58" fontSize={9} fill={ACCENT} fontFamily="JetBrains Mono, monospace">CAM</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SIDE VIEW · EYES OF SUBJECT</text>
    </svg>
  )
}

/** 浅景深：对焦平面在近景主体与远山之间往复切换，模糊罩反向呼吸 */
function ShallowdofDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="浅景深示意：焦点在近景与远景间切换">
      {/* 远山 */}
      <g>
        <polygon points="180,150 226,72 272,150" fill={MUTED} opacity={0.3} />
        <polygon points="216,150 258,96 296,150" fill={MUTED} opacity={0.2} />
        {/* 远模糊罩：近景清晰时远山糊 */}
        <rect x="176" y="66" width="124" height="88" fill="#f6f6f3" opacity={0.72}>
          <animate attributeName="opacity" values="0.72; 0.06; 0.72" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        </rect>
      </g>
      {/* 近景人物 */}
      <g transform="translate(96 0)">
        <g>
          <animateTransform attributeName="transform" type="scale" values="1 1; 1 1; 1 1" dur="4s" repeatCount="indefinite" />
          <circle cx={0} cy="92" r={11} fill="none" stroke={INK} strokeWidth={2.2} />
          <line x1={0} y1="103" x2={0} y2="134" stroke={INK} strokeWidth={3} />
          <line x1={0} y1="134" x2={-7} y2="152" stroke={INK} strokeWidth={3} />
          <line x1={0} y1="134" x2={7} y2="152" stroke={INK} strokeWidth={3} />
          <line x1={0} y1="110" x2={-11} y2="126" stroke={INK} strokeWidth={2.6} />
          <line x1={0} y1="110" x2={11} y2="126" stroke={INK} strokeWidth={2.6} />
        </g>
        {/* 近模糊罩：远景清晰时人物糊 */}
        <rect x={-22} y="76" width={44} height="80" fill="#f6f6f3" opacity={0.06}>
          <animate attributeName="opacity" values="0.06; 0.72; 0.06" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        </rect>
      </g>
      {/* 对焦指示：在近景与远山之间移动 */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="96 0; 226 0; 96 0" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <line x1={0} y1="52" x2={0} y2="66" stroke={ACCENT} strokeWidth={2} />
        <polygon points="0,72 -5,64 5,64" fill={ACCENT} />
      </g>
      <line x1="16" y1="158" x2="284" y2="158" stroke={INK} strokeWidth={1.6} />
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">RACK FOCUS · f/1.4</text>
      <text x="96" y="180" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">NEAR</text>
      <text x="226" y="180" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">FAR</text>
    </svg>
  )
}

/** 高角度俯拍：侧视，机位居高临下，视锥斜射向地面的小主体 */
function HighangleDiagram() {
  const groundY = 156
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="高角度俯拍侧视示意：机位居高临下，主体显小">
      <path d={`M 16 ${groundY - 46} L 284 ${groundY}`} stroke={INK} strokeWidth={1.6} fill="none" />
      <path d={`M 16 ${groundY - 30} L 284 ${groundY + 12}`} stroke={MUTED} strokeWidth={0.8} strokeDasharray="2 5" fill="none" opacity={0.6} />
      <g transform="translate(226 0) scale(0.72) translate(-68 0)">
        <Subject x={226} y={groundY - 20} />
      </g>
      <text x="226" y={groundY + 16} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT</text>
      <g>
        <animateTransform attributeName="transform" type="rotate" values="0 54 58; 3 54 58; 0 54 58" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <rect x="40" y="44" width={22} height={14} fill={ACCENT} rx={2} />
        <circle cx="51" cy="62" r={3.4} fill={INK} />
        <polygon points="62,52 226,112 226,146" fill={ACCENT} opacity={0.16} />
        <line x1="62" y1="52" x2="226" y2="112" stroke={ACCENT} strokeWidth={1.1} opacity={0.65} />
        <line x1="62" y1="52" x2="226" y2="146" stroke={ACCENT} strokeWidth={1.1} opacity={0.65} />
      </g>
      <text x="51" y="84" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">CAMERA ↓</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SIDE VIEW · LOOKING DOWN</text>
    </svg>
  )
}

/** 蚂蚁视角：贴地仰看，主体顶天立地，天空压成穹顶 */
function WormeyeDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="蚂蚁视角示意：贴地仰看，主体高大">
      <path d="M 20 172 Q 150 6 280 172" fill="none" stroke={MUTED} strokeWidth={1} strokeDasharray="3 5" opacity={0.7} />
      <line x1="16" y1="172" x2="284" y2="172" stroke={INK} strokeWidth={1.6} />
      <g transform="translate(150 0)">
        <g>
          <animateTransform attributeName="transform" type="scale" values="1 1; 1 1.035; 1 1" dur="2.6s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <circle cx={0} cy="60" r={13} fill="none" stroke={INK} strokeWidth={2.2} />
          <line x1={0} y1="73" x2={0} y2="128" stroke={INK} strokeWidth={3} />
          <line x1={0} y1="88" x2={-14} y2="108" stroke={INK} strokeWidth={2.6} />
          <line x1={0} y1="88" x2={14} y2="108" stroke={INK} strokeWidth={2.6} />
          <line x1={0} y1="128" x2={-10} y2="166" stroke={INK} strokeWidth={3} />
          <line x1={0} y1="128" x2={10} y2="166" stroke={INK} strokeWidth={3} />
        </g>
      </g>
      <rect x="36" y="158" width={20} height={12} fill={ACCENT} rx={2} />
      <polygon points="56,164 118,96 118,178" fill={ACCENT} opacity={0.18} />
      <line x1="56" y1="164" x2="118" y2="96" stroke={ACCENT} strokeWidth={1.1} opacity={0.65} />
      <line x1="56" y1="164" x2="118" y2="178" stroke={ACCENT} strokeWidth={1.1} opacity={0.65} />
      <text x="46" y="150" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">CAM ↑</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">GROUND LEVEL · LOOKING UP</text>
    </svg>
  )
}

/** 垂直摇镜：景物沿垂直轴从脚下升到峰顶 */
function TiltDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="垂直摇镜示意：镜头沿垂直轴从脚下摇到峰顶">
      <line x1="150" y1="30" x2="150" y2="164" stroke={ACCENT} strokeWidth={1} strokeDasharray="4 4" opacity={0.6} />
      <polygon points="150,22 145,34 155,34" fill={ACCENT} />
      <polygon points="150,172 145,160 155,160" fill={ACCENT} />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 26; 0 -26; 0 26" dur="4.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <line x1="16" y1="140" x2="284" y2="140" stroke={MUTED} strokeWidth={1.2} strokeDasharray="6 4" />
        <polygon points="90,140 150,52 210,140" fill={MUTED} opacity={0.3} />
        <polygon points="140,140 190,86 240,140" fill={MUTED} opacity={0.2} />
        <g transform="translate(150 132) scale(0.6)">
          <circle cx={0} cy={-16} r={4} fill={INK} />
          <line x1={0} y1={-12} x2={0} y2={4} stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1={4} x2={-4} y2={14} stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1={4} x2={4} y2={14} stroke={INK} strokeWidth={2.4} />
        </g>
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">VERTICAL TILT · GROUND TO PEAK</text>
    </svg>
  )
}

/** 中景：取景框卡在腰际，人物与背景各让一步 */
function MediumDiagram() {
  const cy = 100
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="中景示意：腰以上取景">
      <polygon points="40,160 110,64 180,160" fill={MUTED} opacity={0.22} />
      <polygon points="150,160 224,52 296,160" fill={MUTED} opacity={0.16} />
      <line x1="16" y1="160" x2="284" y2="160" stroke={INK} strokeWidth={1.6} />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 0 -2; 0 0" dur="3s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <circle cx="150" cy={cy - 24} r={10} fill="none" stroke={INK} strokeWidth={2.2} />
        <line x1="150" y1={cy - 14} x2="150" y2={cy + 26} stroke={INK} strokeWidth={2.8} />
        <line x1="150" y1={cy - 4} x2="138" y2={cy + 14} stroke={INK} strokeWidth={2.4} />
        <line x1="150" y1={cy - 4} x2="162" y2={cy + 14} stroke={INK} strokeWidth={2.4} />
        <line x1="150" y1={cy + 26} x2="142" y2={cy + 52} stroke={INK} strokeWidth={2.8} />
        <line x1="150" y1={cy + 26} x2="158" y2={cy + 52} stroke={INK} strokeWidth={2.8} />
      </g>
      <rect x="56" y="46" width="188" height="96" fill="none" stroke={ACCENT} strokeWidth={1.4} />
      <line x1="56" y1={cy + 26} x2="244" y2={cy + 26} stroke={ACCENT} strokeWidth={1} strokeDasharray="4 4" opacity={0.7} />
      <text x="240" y={cy + 40} textAnchor="end" fontSize={9} fill={ACCENT} fontFamily="JetBrains Mono, monospace">WAIST LINE</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">MEDIUM SHOT · WAIST UP</text>
    </svg>
  )
}

/** 大特写：眼睛占满画面，瞳孔映出雪山，缓慢眨一次 */
function EcuDiagram() {
  const cx = 150
  const cy = 98
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="大特写示意：眼睛占满画面">
      {/* 眼睛轮廓（上下眼睑缓慢眨动） */}
      <g>
        <animateTransform attributeName="transform" type="scale" values="1 1; 1 1; 1 0.12; 1 1; 1 1" keyTimes="0; 0.55; 0.62; 0.7; 1" dur="4.5s" repeatCount="indefinite" calcMode="spline" keySplines="0 0 1 1; 0.3 0 0.7 1; 0.3 0 0.7 1; 0 0 1 1" />
        <path d={`M ${cx - 92} ${cy} Q ${cx} ${cy - 62} ${cx + 92} ${cy} Q ${cx} ${cy + 62} ${cx - 92} ${cy} Z`} fill="none" stroke={INK} strokeWidth={2.4} />
        {/* 虹膜与瞳孔 */}
        <circle cx={cx} cy={cy} r={30} fill="none" stroke={INK} strokeWidth={1.6} opacity={0.8} />
        <circle cx={cx} cy={cy} r={13} fill={INK} />
        {/* 瞳孔里的雪山倒影 */}
        <polygon points={`${cx - 8},${cy + 2} ${cx - 2},${cy - 8} ${cx + 3},${cy + 2}`} fill="#f6f6f3" opacity={0.9} />
        <polygon points={`${cx + 1},${cy + 2} ${cx + 6},${cy - 5} ${cx + 10},${cy + 2}`} fill="#f6f6f3" opacity={0.7} />
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">EXTREME CLOSE-UP · EYE</text>
      <text x="150" y="180" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">PEAKS REFLECTED IN IRIS</text>
    </svg>
  )
}

/** 长镜头：时间轴上的播放头匀速前行，不剪辑 */
function LongtakeDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="长镜头示意：一镜到底，播放头不中断前行">
      <line x1="30" y1="120" x2="270" y2="120" stroke={INK} strokeWidth={1.6} />
      {[0, 1, 2, 3].map(i => (
        <line key={i} x1={30 + i * 80} y1="114" x2={30 + i * 80} y2="126" stroke={MUTED} strokeWidth={1} />
      ))}
      <text x="30" y="140" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">0s</text>
      <text x="270" y="140" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">3min</text>
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 240 0; 0 0" keyTimes="0; 0.92; 1" dur="6s" repeatCount="indefinite" calcMode="spline" keySplines="0.3 0 0.7 1; 0.4 0 0.6 1" />
        <line x1="30" y1="96" x2="30" y2="132" stroke={ACCENT} strokeWidth={2} />
        <polygon points="30,88 25,98 35,98" fill={ACCENT} />
      </g>
      <circle cx="52" cy="52" r={5} fill={ACCENT}>
        <animate attributeName="opacity" values="1; 0.25; 1" dur="1.6s" repeatCount="indefinite" />
      </circle>
      <text x="66" y="56" fontSize={10} fill={INK} fontFamily="JetBrains Mono, monospace">REC · ONE TAKE</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">NO CUTS · TIME UNBROKEN</text>
    </svg>
  )
}

/** 逆光剪影：主体只剩轮廓，太阳在身后脉动 */
function SilhouetteDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="逆光剪影示意：光在背后，主体只剩轮廓">
      <g>
        <animate attributeName="opacity" values="1; 0.78; 1" dur="3.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <circle cx="150" cy="92" r={30} fill={ACCENT} opacity={0.3} />
        <circle cx="150" cy="92" r={17} fill={ACCENT} opacity={0.75} />
      </g>
      <polygon points="16,150 84,96 150,150" fill={MUTED} opacity={0.3} />
      <polygon points="150,150 224,88 284,150" fill={MUTED} opacity={0.24} />
      <line x1="16" y1="150" x2="284" y2="150" stroke={INK} strokeWidth={1.6} />
      <g transform="translate(150 118)">
        <circle cx={0} cy={-26} r={6} fill={INK} />
        <line x1={0} y1={-20} x2={0} y2="0" stroke={INK} strokeWidth={3.4} />
        <line x1={0} y1={-14} x2={-8} y2={-2} stroke={INK} strokeWidth={3} />
        <line x1={0} y1={-14} x2={8} y2={-2} stroke={INK} strokeWidth={3} />
        <line x1={0} y1="0" x2={-6} y2="16" stroke={INK} strokeWidth={3.4} />
        <line x1={0} y1="0" x2={6} y2="16" stroke={INK} strokeWidth={3.4} />
      </g>
      <rect x="30" y="130" width={20} height={12} fill={ACCENT} rx={2} />
      <polygon points="50,136 118,102 118,158" fill={ACCENT} opacity={0.16} />
      <text x="40" y="122" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">CAM</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">BACKLIT · SILHOUETTE</text>
    </svg>
  )
}

/** 全景：取景框从头到脚装下完整人物 */
function FullDiagram() {
  const groundY = 162
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="全景示意：从头到脚取景">
      <polygon points="40,162 110,70 180,162" fill={MUTED} opacity={0.2} />
      <line x1="16" y1={groundY} x2="284" y2={groundY} stroke={INK} strokeWidth={1.6} />
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 0 -2; 0 0" dur="3s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <circle cx="150" cy="58" r={9} fill="none" stroke={INK} strokeWidth={2} />
        <line x1="150" y1="67" x2="150" y2="112" stroke={INK} strokeWidth={2.6} />
        <line x1="150" y1="76" x2="140" y2="94" stroke={INK} strokeWidth={2.2} />
        <line x1="150" y1="76" x2="160" y2="94" stroke={INK} strokeWidth={2.2} />
        <line x1="150" y1="112" x2="143" y2="146" stroke={INK} strokeWidth={2.6} />
        <line x1="150" y1="112" x2="157" y2="146" stroke={INK} strokeWidth={2.6} />
      </g>
      {/* 全身取景框：头顶与脚底留边 */}
      <rect x="96" y="38" width="108" height="124" fill="none" stroke={ACCENT} strokeWidth={1.4} />
      <line x1="88" y1="42" x2="104" y2="42" stroke={ACCENT} strokeWidth={1.4} />
      <line x1="196" y1="42" x2="212" y2="42" stroke={ACCENT} strokeWidth={1.4} />
      <line x1="88" y1="158" x2="104" y2="158" stroke={ACCENT} strokeWidth={1.4} />
      <line x1="196" y1="158" x2="212" y2="158" stroke={ACCENT} strokeWidth={1.4} />
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">FULL SHOT · HEAD TO TOE</text>
    </svg>
  )
}

/** 平拍：机位与眼睛齐平，视锥水平，高/低位用虚线对比 */
function EyelevelDiagram() {
  const eyeY = 92
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="平拍示意：机位与眼睛齐平">
      <line x1="16" y1="158" x2="284" y2="158" stroke={INK} strokeWidth={1.6} />
      <line x1="16" y1={eyeY} x2="284" y2={eyeY} stroke={MUTED} strokeWidth={0.8} strokeDasharray="2 6" opacity={0.6} />
      <Subject x={206} y={158 - 46} />
      <text x="206" y="172" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT</text>
      {/* 平位摄影机 */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 0 -1.4; 0 0" dur="3.4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <rect x="52" y={eyeY - 7} width={22} height={14} fill={ACCENT} rx={2} />
        <circle cx="63" cy={eyeY + 10} r={3.4} fill={INK} />
        <polygon points={`74,${eyeY} 176,${eyeY - 24} 176,${eyeY + 24}`} fill={ACCENT} opacity={0.16} />
        <line x1="74" y1={eyeY} x2="176" y2={eyeY - 24} stroke={ACCENT} strokeWidth={1.1} opacity={0.65} />
        <line x1="74" y1={eyeY} x2="176" y2={eyeY + 24} stroke={ACCENT} strokeWidth={1.1} opacity={0.65} />
      </g>
      <text x="63" y="122" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">CAMERA =</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">EYE LEVEL · NEUTRAL</text>
    </svg>
  )
}

/** 推轨：侧视，摄影机沿轨道线滑向主体 */
function DollyDiagram() {
  const groundY = 154
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="推轨示意：摄影机沿轨道滑向主体">
      <line x1="16" y1={groundY} x2="284" y2={groundY} stroke={INK} strokeWidth={1.6} />
      {/* 轨道 */}
      <line x1="34" y1={groundY - 4} x2="150" y2={groundY - 4} stroke={MUTED} strokeWidth={1.2} strokeDasharray="6 3" />
      <Subject x={216} y={groundY - 24} />
      <text x="216" y={groundY + 16} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT</text>
      {/* 滑行的摄影机 */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 84 0; 0 0" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <rect x="40" y={groundY - 24} width={22} height={14} fill={ACCENT} rx={2} />
        <circle cx="51" cy={groundY - 7} r={3.4} fill={INK} />
        <line x1="40" y1={groundY - 10} x2="26" y2={groundY - 10} stroke={ACCENT} strokeWidth={1.2} opacity={0.6} />
        <line x1="40" y1={groundY - 18} x2="22" y2={groundY - 18} stroke={ACCENT} strokeWidth={1.2} opacity={0.4} />
        <polygon points={`62,${groundY - 17} 168,${groundY - 42} 168,${groundY - 2}`} fill={ACCENT} opacity={0.16} />
        <line x1="62" y1={groundY - 17} x2="168" y2={groundY - 42} stroke={ACCENT} strokeWidth={1.1} opacity={0.65} />
        <line x1="62" y1={groundY - 17} x2="168" y2={groundY - 2} stroke={ACCENT} strokeWidth={1.1} opacity={0.65} />
      </g>
      <text x="80" y={groundY + 16} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">DOLLY →</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">ON TRACKS · PUSH IN</text>
    </svg>
  )
}

/** 稳定器：俯视，机身沿丝滑波浪线贴身跟随主体 */
function SteadicamDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="稳定器跟拍示意：丝滑贴身跟随">
      <line x1="30" y1="76" x2="270" y2="76" stroke={MUTED} strokeWidth={1} strokeDasharray="3 5" />
      {/* 行走主体 */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 140 0; 0 0" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <circle cx="70" cy="76" r={6} fill={INK} />
        <text x="70" y="58" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT →</text>
      </g>
      {/* 稳定器机位：同步跟随 + 丝滑波浪 */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 140 0; 0 0" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0; 6 -2.4; 0 0; -6 2.4; 0 0" dur="2.8s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1; 0.4 0 0.6 1; 0.4 0 0.6 1" />
          <rect x="62" y="126" width={16} height={11} fill={ACCENT} rx={2} />
          <polygon points="70,126 58,86 82,86" fill={ACCENT} opacity={0.18} />
        </g>
        {/* 丝滑波浪轨迹 */}
        <path d="M 52 140 Q 62 132 70 140 T 88 140 T 106 140" fill="none" stroke={ACCENT} strokeWidth={1.2} opacity={0.55} />
        <text x="70" y="160" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">GLIDE →</text>
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">TOP VIEW · SILKY GLIDE</text>
    </svg>
  )
}

/** 旋转镜头：画幅绕中心整圈翻滚 */
function RollDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="旋转镜头示意：画幅绕中心整圈旋转">
      <rect x="30" y="26" width="240" height="138" fill="none" stroke={MUTED} strokeWidth={1} strokeDasharray="3 5" opacity={0.6} />
      <g>
        <animateTransform attributeName="transform" type="rotate" from="0 150 95" to="360 150 95" dur="5s" repeatCount="indefinite" />
        <rect x="66" y="40" width="168" height="110" fill="none" stroke={INK} strokeWidth={1.6} />
        <line x1="66" y1="110" x2="234" y2="110" stroke={MUTED} strokeWidth={1.2} strokeDasharray="6 4" />
        <polygon points="96,110 140,58 184,110" fill={MUTED} opacity={0.3} />
        <g transform="translate(150 100) scale(0.72)">
          <circle cx={0} cy={-16} r={4} fill={INK} />
          <line x1={0} y1={-12} x2={0} y2={4} stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1={4} x2={-4} y2={14} stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1={4} x2={4} y2={14} stroke={INK} strokeWidth={2.4} />
        </g>
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">ROLL · 360° SPIN</text>
    </svg>
  )
}

/** 定格：动作与水滴骤停，时钟秒针冻结 */
function FreezeDiagram() {
  const groundY = 158
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="定格示意：时间骤停">
      <line x1="16" y1={groundY} x2="284" y2={groundY} stroke={INK} strokeWidth={1.6} />
      {/* 腾空的主体（保持静止） */}
      <g transform="translate(150 96)">
        <circle cx={0} cy={-20} r={6} fill={INK} />
        <line x1={0} y1={-14} x2={0} y2={8} stroke={INK} strokeWidth={2.6} />
        <line x1={0} y1={-8} x2={-12} y2={-20} stroke={INK} strokeWidth={2.4} />
        <line x1={0} y1={-8} x2={12} y2={-16} stroke={INK} strokeWidth={2.4} />
        <line x1={0} y1="8" x2={-10} y2="22" stroke={INK} strokeWidth={2.6} />
        <line x1={0} y1="8" x2={10} y2="20" stroke={INK} strokeWidth={2.6} />
      </g>
      {/* 冻结的水滴 */}
      {[54, 84, 216, 246].map((x, i) => (
        <circle key={x} cx={x} cy={104 - (i % 2) * 22} r={3.2} fill={ACCENT} opacity={0.7} />
      ))}
      {/* 冻结的秒针 */}
      <circle cx="248" cy="46" r={16} fill="none" stroke={MUTED} strokeWidth={1.4} />
      <line x1="248" y1="46" x2="248" y2="34" stroke={ACCENT} strokeWidth={2} />
      {/* 停在半空的动作虚线 */}
      <path d="M 60 60 Q 90 40 118 62" fill="none" stroke={MUTED} strokeWidth={1} strokeDasharray="2 4" opacity={0.7} />
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">FREEZE FRAME · TIME STOPS</text>
    </svg>
  )
}

/** 双重曝光：人像与风景共用轮廓，两层交替呼吸 */
function DoubleexpoDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="双重曝光示意：两层影像叠加">
      <defs>
        <clipPath id="dx-head">
          <circle cx="150" cy="90" r={44} />
        </clipPath>
      </defs>
      {/* 底层：头部轮廓 */}
      <circle cx="150" cy="90" r={44} fill="none" stroke={INK} strokeWidth={1.8} />
      <line x1="150" y1="134" x2="150" y2="166" stroke={INK} strokeWidth={2.2} />
      {/* 上层：风景在轮廓内显隐 */}
      <g clipPath="url(#dx-head)">
        <g>
          <animate attributeName="opacity" values="0.85; 0.2; 0.85" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <rect x="100" y="44" width="100" height="96" fill={ACCENT} opacity={0.28} />
          <polygon points="104,140 136,84 168,140" fill={MUTED} opacity={0.8} />
          <polygon points="150,140 182,96 206,140" fill={MUTED} opacity={0.6} />
          <circle cx="172" cy="66" r={9} fill={ACCENT} opacity={0.9} />
        </g>
      </g>
      {/* 两个交叠画框 */}
      <rect x="88" y="36" width="104" height="108" fill="none" stroke={ACCENT} strokeWidth={1} opacity={0.5} transform="rotate(-4 140 90)" />
      <rect x="108" y="42" width="104" height="108" fill="none" stroke={MUTED} strokeWidth={1} opacity={0.5} transform="rotate(4 160 96)" />
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">TWO SCENES · ONE FRAME</text>
    </svg>
  )
}

/** 过肩：前景肩头作框，望向远处的主体 */
function OtsDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="过肩镜头示意：前景肩头望向主体">
      {/* 画幅 */}
      <rect x="30" y="26" width="240" height="138" fill="none" stroke={INK} strokeWidth={1.4} />
      {/* 远处主体 */}
      <g transform="translate(150 108) scale(0.8)">
        <circle cx={0} cy={-16} r={4} fill={INK} />
        <line x1={0} y1={-12} x2={0} y2={4} stroke={INK} strokeWidth={2.4} />
        <line x1={0} y1={4} x2={-4} y2={14} stroke={INK} strokeWidth={2.4} />
        <line x1={0} y1={4} x2={4} y2={14} stroke={INK} strokeWidth={2.4} />
      </g>
      <text x="150" y="140" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT B</text>
      {/* 前景肩头（软焦灰块） */}
      <g opacity={0.92}>
        <path d="M 210 164 L 210 96 Q 210 62 244 62 Q 278 62 278 96 L 278 164 Z" fill={MUTED} opacity={0.45} />
        <circle cx="244" cy="52" r={17} fill={MUTED} opacity={0.45} />
      </g>
      <text x="244" y="156" textAnchor="middle" fontSize={9} fill="#f6f6f3" fontFamily="JetBrains Mono, monospace">A</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">OVER-THE-SHOULDER</text>
    </svg>
  )
}

/** 引导线：透视线汇聚到主体 */
function LeadingDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="引导线构图示意：线条汇聚到主体">
      <line x1="16" y1="160" x2="284" y2="160" stroke={INK} strokeWidth={1.6} />
      {/* 汇聚的引导线 */}
      <g stroke={ACCENT} strokeWidth={1.2} opacity={0.65}>
        <line x1="24" y1="160" x2="150" y2="78" />
        <line x1="70" y1="160" x2="150" y2="78" />
        <line x1="276" y1="160" x2="150" y2="78" />
        <line x1="230" y1="160" x2="150" y2="78" />
      </g>
      <line x1="60" y1="132" x2="240" y2="132" stroke={ACCENT} strokeWidth={0.8} opacity={0.3} />
      <line x1="96" y1="106" x2="204" y2="106" stroke={ACCENT} strokeWidth={0.8} opacity={0.3} />
      {/* 消失点上的主体 */}
      <g transform="translate(150 108) scale(0.62)">
        <circle cx={0} cy={-16} r={4} fill={INK} />
        <line x1={0} y1={-12} x2={0} y2={4} stroke={INK} strokeWidth={2.4} />
        <line x1={0} y1={4} x2={-4} y2={14} stroke={INK} strokeWidth={2.4} />
        <line x1={0} y1={4} x2={4} y2={14} stroke={INK} strokeWidth={2.4} />
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">LEADING LINES CONVERGE</text>
    </svg>
  )
}

/** 深焦：前景手与远山同清，三层都咬焦 */
function DeepfocusDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="深焦示意：三层全部清晰">
      <polygon points="180,150 230,58 280,150" fill={MUTED} opacity={0.26} />
      <line x1="16" y1="150" x2="284" y2="150" stroke={INK} strokeWidth={1.6} />
      {/* 中景主体 */}
      <Subject x={170} y={150 - 34} />
      <text x="170" y="166" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">MID</text>
      {/* 前景手杖 */}
      <line x1="52" y1="150" x2="72" y2="70" stroke={INK} strokeWidth={3.4} />
      <circle cx="72" cy="66" r={4.6} fill={INK} />
      <text x="52" y="166" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">NEAR</text>
      <text x="240" y="166" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">FAR</text>
      {/* 三层清晰标记 */}
      {[52, 170, 240].map((x, i) => (
        <g key={x}>
          <animate attributeName="opacity" values="0.9; 0.45; 0.9" dur="2.6s" begin={`${i * 0.4}s`} repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <rect x={x - 14} y="34" width="28" height="14" fill="none" stroke={ACCENT} strokeWidth={1.2} rx={2} />
          <text x={x} y="44" textAnchor="middle" fontSize={8} fill={ACCENT} fontFamily="JetBrains Mono, monospace">SHARP</text>
        </g>
      ))}
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">DEEP FOCUS · ALL PLANES SHARP</text>
    </svg>
  )
}

/** 双人镜头：一框两人 */
function TwoshotDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="双人镜头示意：一框两人">
      <line x1="16" y1="158" x2="284" y2="158" stroke={INK} strokeWidth={1.6} />
      <rect x="56" y="34" width="188" height="118" fill="none" stroke={ACCENT} strokeWidth={1.4} />
      {/* 两人 */}
      {[120, 180].map((x, i) => (
        <g key={x}>
          <animateTransform attributeName="transform" type="translate" values={`${x} 0; ${x + (i === 0 ? 4 : -4)} 0; ${x} 0`} dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <circle cx={0} cy="72" r={8} fill="none" stroke={INK} strokeWidth={2} />
          <line x1={0} y1="80" x2={0} y2="118" stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1="90" x2={i === 0 ? 10 : -10} y2="104" stroke={INK} strokeWidth={2.2} />
          <line x1={0} y1="118" x2={-6} y2="144" stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1="118" x2={6} y2="144" stroke={INK} strokeWidth={2.4} />
        </g>
      ))}
      {/* 视线对望 */}
      <line x1="128" y1="76" x2="172" y2="76" stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" opacity={0.7} />
      <polygon points="176,76 170,73 170,79" fill={MUTED} opacity={0.7} />
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">TWO SHOT · DIALOGUE</text>
      <text x="150" y="180" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">EYELINES CROSS</text>
    </svg>
  )
}

/** 插入镜头：主线切进细节特写 */
function InsertDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="插入镜头示意：切进细节">
      <line x1="16" y1="158" x2="284" y2="158" stroke={INK} strokeWidth={1.6} />
      {/* 主场景（远景人） */}
      <Subject x={86} y={120} />
      <text x="86" y="146" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">MASTER</text>
      {/* 切进的大画框 */}
      <g>
        <animateTransform attributeName="transform" type="scale" values="1; 1.04; 1" dur="3.6s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <rect x="150" y="52" width="110" height="76" fill="none" stroke={ACCENT} strokeWidth={1.6} />
        {/* 手部细节 */}
        <circle cx="205" cy="90" r={16} fill="none" stroke={INK} strokeWidth={2} />
        <line x1="205" y1="74" x2="205" y2="58" stroke={INK} strokeWidth={2.6} />
        <line x1="205" y1="58" x2="218" y2="66" stroke={INK} strokeWidth={2.2} />
      </g>
      <text x="205" y="146" textAnchor="middle" fontSize={9} fill={ACCENT} fontFamily="JetBrains Mono, monospace">INSERT</text>
      {/* 切入箭头 */}
      <path d="M 110 100 Q 130 92 146 90" fill="none" stroke={ACCENT} strokeWidth={1.2} strokeDasharray="3 3" />
      <polygon points="150,89 143,86 144,93" fill={ACCENT} />
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">CUTAWAY · DETAIL</text>
    </svg>
  )
}

/** 窥视视角：前景遮挡里藏着观看者 */
function VoyeurDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="窥视视角示意：隐蔽观看">
      <rect x="30" y="26" width="240" height="138" fill="none" stroke={INK} strokeWidth={1.4} />
      {/* unaware 的主体 */}
      <g transform="translate(190 0)">
        <animateTransform attributeName="transform" type="translate" values="190 0; 172 0; 190 0" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <Subject x={0} y={122} />
      </g>
      <text x="190" y="148" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">UNAWARE</text>
      {/* 前景遮挡枝桠 */}
      <g fill={INK} opacity={0.82}>
        <ellipse cx="62" cy="50" rx="34" ry="12" transform="rotate(-24 62 50)" />
        <ellipse cx="46" cy="96" rx="30" ry="10" transform="rotate(14 46 96)" />
        <ellipse cx="250" cy="44" rx="26" ry="9" transform="rotate(18 250 44)" />
        <circle cx="70" cy="140" r={10} />
      </g>
      {/* 窥视的眼睛 */}
      <g>
        <animate attributeName="opacity" values="0.25; 1; 0.25" dur="3s" repeatCount="indefinite" />
        <ellipse cx="34" cy="164" rx="9" ry="5" fill="none" stroke={ACCENT} strokeWidth={1.4} />
        <circle cx="34" cy="164" r={2.2} fill={ACCENT} />
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">HIDDEN VIEWER · OBSCURED</text>
    </svg>
  )
}

/** 车窗视角：仪表台剪影 + 挡风画框 + 前方世界 */
function WindshieldDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="车窗视角示意：隔着玻璃看世界">
      {/* 挡风玻璃框 */}
      <path d="M 40 160 L 40 66 Q 150 34 260 66 L 260 160 Z" fill="none" stroke={INK} strokeWidth={1.6} />
      {/* 窗外世界（缓动） */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; -30 0; 0 0" dur="4.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <polygon points="70,160 130,88 190,160" fill={MUTED} opacity={0.3} />
        <polygon points="160,160 226,76 292,160" fill={MUTED} opacity={0.22} />
        <g transform="translate(168 138) scale(0.7)">
          <circle cx={0} cy={-16} r={4} fill={INK} />
          <line x1={0} y1={-12} x2={0} y2={4} stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1={4} x2={-4} y2={14} stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1={4} x2={4} y2={14} stroke={INK} strokeWidth={2.4} />
        </g>
      </g>
      {/* 仪表台剪影 */}
      <path d="M 16 160 L 16 138 Q 150 118 284 138 L 284 160 Z" fill={INK} opacity={0.85} />
      <text x="150" y="154" textAnchor="middle" fontSize={9} fill="#f6f6f3" fontFamily="JetBrains Mono, monospace">DASHBOARD</text>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">THROUGH THE WINDSHIELD</text>
    </svg>
  )
}

/** 垂直俯冲：俯视，高度圈收拢、相机直坠主体 */
function DropDiagram() {
  const cx = 150
  const cy = 100
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="垂直俯冲示意：相机垂直坠向主体">
      {/* 高度圈：收拢 = 下坠 */}
      <g transform={`translate(${cx} ${cy})`}>
        <g>
          <animateTransform attributeName="transform" type="scale" values="1.35; 0.8; 1.35" dur="3.6s" repeatCount="indefinite" calcMode="spline" keySplines="0.3 0 0.7 1; 0.3 0 0.7 1" />
          <circle cx={0} cy={0} r={30} fill="none" stroke={MUTED} strokeWidth={1} strokeDasharray="3 4" />
          <circle cx={0} cy={0} r={56} fill="none" stroke={MUTED} strokeWidth={0.9} strokeDasharray="3 5" opacity={0.75} />
          <circle cx={0} cy={0} r={84} fill="none" stroke={MUTED} strokeWidth={0.8} strokeDasharray="2 6" opacity={0.5} />
        </g>
      </g>
      <circle cx={cx} cy={cy} r={6} fill={INK} />
      <text x={cx} y={cy + 22} textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SUBJECT</text>
      {/* 下坠的相机（animateMotion 以原点跟随路径，子元素用相对坐标） */}
      <g>
        <animateMotion dur="3.6s" repeatCount="indefinite" path={`M ${cx} 34 L ${cx} 76`} keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="spline" keySplines="0.5 0 1 1; 0.3 0 0.7 1" />
        <rect x={-11} y={-7} width={22} height={13} fill={ACCENT} rx={2} />
        <line x1={0} y1="14" x2={0} y2="26" stroke={ACCENT} strokeWidth={2} />
        <polygon points="0,30 -5,20 5,20" fill={ACCENT} />
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">TOP VIEW · VERTICAL DROP</text>
    </svg>
  )
}

/** 穿云揭示：云带被镜头劈开，山谷显现 */
function CloudpierceDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="穿云揭示示意：破云而出">
      {/* 上方天空 */}
      <circle cx="238" cy="46" r={13} fill={ACCENT} opacity={0.55} />
      {/* 云带（被向两侧拨开） */}
      <g fill={MUTED} opacity={0.5}>
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0; -26 0; 0 0" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <ellipse cx="86" cy="88" rx="66" ry="15" />
          <ellipse cx="140" cy="98" rx="42" ry="11" />
        </g>
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0; 26 0; 0 0" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <ellipse cx="214" cy="88" rx="66" ry="15" />
          <ellipse cx="160" cy="80" rx="38" ry="10" />
        </g>
      </g>
      {/* 云下显露的山谷 */}
      <g>
        <animate attributeName="opacity" values="0.25; 1; 0.25" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        <polygon points="60,170 116,110 172,170" fill={MUTED} opacity={0.5} />
        <polygon points="140,170 200,118 258,170" fill={MUTED} opacity={0.36} />
        <g transform="translate(160 148) scale(0.6)">
          <circle cx={0} cy={-16} r={4} fill={INK} />
          <line x1={0} y1={-12} x2={0} y2={4} stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1={4} x2={-4} y2={14} stroke={INK} strokeWidth={2.4} />
          <line x1={0} y1="4" x2={4} y2="14" stroke={INK} strokeWidth={2.4} />
        </g>
      </g>
      {/* 穿云箭头 */}
      <line x1="150" y1="26" x2="150" y2="150" stroke={ACCENT} strokeWidth={1.6} strokeDasharray="5 4" opacity={0.8} />
      <polygon points="150,158 145,146 155,146" fill={ACCENT} />
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">DESCEND THROUGH CLOUDS</text>
    </svg>
  )
}

/** 分屏：一框多画并置 */
function SplitDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="分屏示意：多画面并置">
      <rect x="40" y="34" width="220" height="122" fill="none" stroke={INK} strokeWidth={1.6} />
      <line x1="113" y1="34" x2="113" y2="156" stroke={INK} strokeWidth={1.4} />
      <line x1="187" y1="34" x2="187" y2="156" stroke={INK} strokeWidth={1.4} />
      {[76, 150, 224].map((x, i) => (
        <g key={x}>
          <animate attributeName="opacity" values="0.55; 1; 0.55" dur="3s" begin={`${i * 1}s`} repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <polygon points={`${x - 22},140 ${x},${100 - i * 10} ${x + 22},140`} fill={MUTED} opacity={0.5} />
          <circle cx={x} cy="128" r={3} fill={ACCENT} />
        </g>
      ))}
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SPLIT SCREEN · SIMULTANEOUS</text>
      <text x="150" y="176" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">THREE STORIES AT ONCE</text>
    </svg>
  )
}

/** 镜面反射：水线上下两个世界互为镜像 */
function MirrorDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="镜面反射示意：水中倒影">
      {/* 实像 */}
      <g transform="translate(150 0)">
        <circle cx={0} cy="58" r={8} fill="none" stroke={INK} strokeWidth={2} />
        <line x1={0} y1="66" x2={0} y2="102" stroke={INK} strokeWidth={2.4} />
        <line x1={0} y1="74" x2={-9} y2="88" stroke={INK} strokeWidth={2.2} />
        <line x1={0} y1="74" x2={9} y2="88" stroke={INK} strokeWidth={2.2} />
        <line x1={0} y1="102" x2={-6} y2="124" stroke={INK} strokeWidth={2.4} />
        <line x1={0} y1="102" x2={6} y2="124" stroke={INK} strokeWidth={2.4} />
      </g>
      {/* 水线 */}
      <line x1="30" y1="132" x2="270" y2="132" stroke={ACCENT} strokeWidth={1.6} />
      {/* 倒影（轻微涟漪错位） */}
      <g transform="translate(150 0)" opacity={0.45}>
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0; 3 0; -2 0; 0 0" dur="3.4s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1; 0.4 0 0.6 1" />
          <g transform="scale(1 -1) translate(0 -264)">
            <circle cx={0} cy="58" r={8} fill="none" stroke={INK} strokeWidth={2} />
            <line x1={0} y1="66" x2={0} y2="102" stroke={INK} strokeWidth={2.4} />
            <line x1={0} y1="102" x2={-6} y2="124" stroke={INK} strokeWidth={2.4} />
            <line x1={0} y1="102" x2={6} y2="124" stroke={INK} strokeWidth={2.4} />
          </g>
        </g>
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">REFLECTION · TWO WORLDS</text>
    </svg>
  )
}

/** 日夜转换：一框两半，日光与星夜互相推移 */
function DaynightDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="日夜转换示意：一框两时">
      <defs>
        <clipPath id="dn-frame">
          <rect x="40" y="30" width="220" height="126" />
        </clipPath>
      </defs>
      <rect x="40" y="30" width="220" height="126" fill="none" stroke={INK} strokeWidth={1.6} />
      <g clipPath="url(#dn-frame)">
        {/* 日半边 */}
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0; 40 0; 0 0" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <rect x="40" y="30" width="140" height="126" fill={ACCENT} opacity={0.14} />
          <circle cx="92" cy="66" r={14} fill={ACCENT} opacity={0.75} />
          <polygon points="60,156 108,84 156,156" fill={MUTED} opacity={0.4} />
        </g>
        {/* 夜半边 */}
        <g>
          <animateTransform attributeName="transform" type="translate" values="0 0; -40 0; 0 0" dur="5s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <rect x="180" y="30" width="80" height="126" fill={INK} opacity={0.16} />
          <circle cx="224" cy="62" r={9} fill={MUTED} />
          <circle cx="224" cy="62" r={14} fill="none" stroke={MUTED} strokeWidth={0.8} opacity={0.5} />
          {[200, 246, 214, 238].map((x, i) => (
            <circle key={x} cx={x} cy={44 + (i % 2) * 14} r={1.4} fill={INK} />
          ))}
        </g>
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">DAY ⇄ NIGHT · ONE FRAME</text>
    </svg>
  )
}

/** 柔焦：主体裹在光晕里，轮廓发光渐强渐弱 */
function SoftfocusDiagram() {
  return (
    <svg viewBox="0 0 300 190" className="diagram-box" role="img" aria-label="柔焦示意：朦胧光晕">
      <line x1="16" y1="158" x2="284" y2="158" stroke={INK} strokeWidth={1.6} />
      {/* 光晕 */}
      <g transform="translate(150 0)">
        <g>
          <animateTransform attributeName="transform" type="scale" values="1; 1.12; 1" dur="3.2s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          <circle cx={0} cy="84" r={44} fill={ACCENT} opacity={0.16} />
          <circle cx={0} cy="84" r={30} fill={ACCENT} opacity={0.14} />
        </g>
      </g>
      {/* 柔化主体（虚线轮廓 = 不锐利） */}
      <g stroke={INK} fill="none" strokeDasharray="2.5 2">
        <circle cx="150" cy="66" r={9} strokeWidth={2} />
        <line x1="150" y1="75" x2="150" y2="112" strokeWidth={2.4} />
        <line x1="150" y1="112" x2="142" y2="140" strokeWidth={2.4} />
        <line x1="150" y1="112" x2="158" y2="140" strokeWidth={2.4} />
      </g>
      {/* 锐度标记被划掉 */}
      <g opacity={0.6}>
        <rect x="212" y="52" width="40" height="14" fill="none" stroke={MUTED} strokeWidth={1} rx={2} />
        <text x="232" y="62" textAnchor="middle" fontSize={8} fill={MUTED} fontFamily="JetBrains Mono, monospace">SHARP</text>
        <line x1="210" y1="66" x2="254" y2="52" stroke={ACCENT} strokeWidth={1.6} />
      </g>
      <text x="150" y="18" textAnchor="middle" fontSize={9} fill={MUTED} fontFamily="JetBrains Mono, monospace">SOFT FOCUS · HALATION GLOW</text>
    </svg>
  )
}

export function CameraDiagram({ kind }: { kind: DiagramKind }) {
  if (kind === 'orbit') return <OrbitDiagram />
  if (kind === 'highangle') return <HighangleDiagram />
  if (kind === 'wormeye') return <WormeyeDiagram />
  if (kind === 'tilt') return <TiltDiagram />
  if (kind === 'topdown') return <TopdownDiagram />
  if (kind === 'truck') return <TruckDiagram />
  if (kind === 'crane') return <CraneDiagram />
  if (kind === 'zoom') return <ZoomDiagram />
  if (kind === 'fpv') return <FpvDiagram />
  if (kind === 'telephoto') return <TelephotoDiagram />
  if (kind === 'whippan') return <WhippanDiagram />
  if (kind === 'pov') return <PovDiagram />
  if (kind === 'shallowdof') return <ShallowdofDiagram />
  if (kind === 'medium') return <MediumDiagram />
  if (kind === 'ecu') return <EcuDiagram />
  if (kind === 'longtake') return <LongtakeDiagram />
  if (kind === 'silhouette') return <SilhouetteDiagram />
  if (kind === 'full') return <FullDiagram />
  if (kind === 'eyelevel') return <EyelevelDiagram />
  if (kind === 'dolly') return <DollyDiagram />
  if (kind === 'steadicam') return <SteadicamDiagram />
  if (kind === 'roll') return <RollDiagram />
  if (kind === 'freeze') return <FreezeDiagram />
  if (kind === 'doubleexpo') return <DoubleexpoDiagram />
  if (kind === 'ots') return <OtsDiagram />
  if (kind === 'leading') return <LeadingDiagram />
  if (kind === 'deepfocus') return <DeepfocusDiagram />
  if (kind === 'twoshot') return <TwoshotDiagram />
  if (kind === 'insert') return <InsertDiagram />
  if (kind === 'voyeur') return <VoyeurDiagram />
  if (kind === 'windshield') return <WindshieldDiagram />
  if (kind === 'drop') return <DropDiagram />
  if (kind === 'cloudpierce') return <CloudpierceDiagram />
  if (kind === 'split') return <SplitDiagram />
  if (kind === 'mirror') return <MirrorDiagram />
  if (kind === 'daynight') return <DaynightDiagram />
  if (kind === 'softfocus') return <SoftfocusDiagram />
  if (kind === 'lowangle') return <LowAngleDiagram />
  if (kind === 'dollyzoom') return <DollyZoomDiagram />
  if (kind === 'establishing') return <EstablishingDiagram />
  if (kind === 'closeup') return <CloseupDiagram />
  if (kind === 'dutch') return <DutchDiagram />
  if (kind === 'handheld') return <HandheldDiagram />
  if (kind === 'slowmo') return <SlowmoDiagram />
  if (kind === 'bullettime') return <BulletTimeDiagram />
  if (kind === 'timelapse') return <TimelapseDiagram />
  if (kind === 'symmetry') return <SymmetryDiagram />
  return <FrameDiagram />
}

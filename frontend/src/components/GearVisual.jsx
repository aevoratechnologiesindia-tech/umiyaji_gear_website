export default function GearVisual({ compact = false }) {
  return (
    <div className={`group relative grid place-items-center overflow-hidden rounded-[2.25rem] border border-white/70 bg-white/45 shadow-industrial backdrop-blur-xl ${compact ? 'min-h-64' : 'min-h-[520px]'}`}>
      <div className="absolute inset-0 blueprint-surface opacity-90" />
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-geargreen/15 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-bluebrand/15 blur-3xl" />
      <div className="absolute inset-x-8 top-8 h-px bg-gradient-to-r from-transparent via-accentred/70 to-transparent" />

      <div className="gearbox-scene">
        <div className="gearbox-orbit-ring gearbox-orbit-ring-a" />
        <div className="gearbox-orbit-ring gearbox-orbit-ring-b" />
        <div className="gearbox-platform" />
        <div className="gearbox-glow" />
        <div className="gear-train-base" />
        <div className="precision-shaft precision-shaft-a" />
        <div className="precision-shaft precision-shaft-b" />
        <div className="precision-shaft precision-shaft-c" />
        <div className="real-gear real-gear-a">
          <div className="real-gear-ring" />
          <div className="real-gear-hub" />
        </div>
        <div className="real-gear real-gear-b">
          <div className="real-gear-ring" />
          <div className="real-gear-hub" />
        </div>
        <div className="real-gear real-gear-c">
          <div className="real-gear-ring" />
          <div className="real-gear-hub" />
        </div>
        <div className="real-gear real-gear-d">
          <div className="real-gear-ring" />
          <div className="real-gear-hub" />
        </div>
        <div className="bearing bearing-a" />
        <div className="bearing bearing-b" />
        <div className="torque-line torque-line-a" />
        <div className="torque-line torque-line-b" />
        <div className="torque-line torque-line-c" />
      </div>

    </div>
  );
}

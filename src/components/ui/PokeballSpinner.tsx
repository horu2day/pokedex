interface PokeballSpinnerProps {
  size?: number;
}

export default function PokeballSpinner({ size = 60 }: PokeballSpinnerProps) {
  const borderWidth = Math.max(2, Math.round(size * 0.05));
  const centerSize = Math.round(size * 0.2);
  const centerBorder = Math.max(2, Math.round(size * 0.05));
  const stripeHeight = Math.max(2, Math.round(size * 0.07));

  return (
    <>
      <style>{`
        @keyframes pokeball-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      <div
        role="status"
        aria-label="Loading..."
        className="relative rounded-full overflow-hidden"
        style={{
          width: size,
          height: size,
          border: `${borderWidth}px solid #333`,
          animation: "pokeball-spin 0.8s linear infinite",
        }}
      >
        {/* Top half - red */}
        <div
          className="absolute top-0 left-0 w-full"
          style={{
            height: "50%",
            backgroundColor: "#EE1515",
          }}
        />
        {/* Bottom half - white */}
        <div
          className="absolute bottom-0 left-0 w-full"
          style={{
            height: "50%",
            backgroundColor: "#FFFFFF",
          }}
        />
        {/* Center stripe */}
        <div
          className="absolute left-0 w-full"
          style={{
            top: "50%",
            height: stripeHeight,
            marginTop: -(stripeHeight / 2),
            backgroundColor: "#333",
          }}
        />
        {/* Center button */}
        <div
          className="absolute rounded-full"
          style={{
            width: centerSize,
            height: centerSize,
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "#FFFFFF",
            border: `${centerBorder}px solid #333`,
          }}
        />
      </div>
    </>
  );
}

export default function Container({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "0 20px 60px",
        lineHeight: 1.7,
      }}
    >
      {children}
    </div>
  );
}

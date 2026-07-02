export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "var(--bg-main)",
          overflow: "hidden",
          fontFamily: "'Inter', 'SF Pro Display', sans-serif",
          color: "var(--text-primary)"
        }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          :root {
            --bg-main: #F7F7F8;
            --glass-bg: rgba(255, 255, 255, 0.72);
            --glass-border: rgba(255, 255, 255, 0.35);
            --glass-blur: 30px;
            --text-primary: #111827;
            --accent: #6366F1;
            --success: #22C55E;
            --warning: #F59E0B;
          }
          
          /* Hide scrollbar for Chrome, Safari and Opera */
          ::-webkit-scrollbar {
            display: none;
          }
          /* Hide scrollbar for IE, Edge and Firefox */
          * {
            -ms-overflow-style: none;  /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
          }
        `}} />
        {children}
      </body>
    </html>
  );
}
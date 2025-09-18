export const metadata = {
  title: 'My Next.js Site',
  description: 'A static Next.js site created with Backstage',
}

export default function RootLayout({ children }) {
  const bodyStyle = { 
    fontFamily: 'system-ui, sans-serif', 
    margin: 0, 
    padding: '2rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    minHeight: '100vh'
  };

  return (
    <html lang="en">
      <body style={bodyStyle}>
        {children}
      </body>
    </html>
  );
}

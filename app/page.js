export default function Home() {
  const mainStyle = { 
    maxWidth: '800px', 
    margin: '0 auto', 
    textAlign: 'center' 
  };
  
  const headingStyle = { 
    fontSize: '3rem', 
    marginBottom: '1rem' 
  };
  
  const paragraphStyle = { 
    fontSize: '1.2rem', 
    marginBottom: '1rem' 
  };
  
  const subTextStyle = { 
    fontSize: '1rem', 
    opacity: 0.8, 
    marginBottom: '1rem' 
  };
  
  const cardStyle = { 
    marginTop: '2rem', 
    padding: '1rem', 
    background: 'rgba(255,255,255,0.1)', 
    borderRadius: '8px' 
  };
  
  const smallTextStyle = { 
    fontSize: '0.9rem', 
    opacity: 0.7 
  };

  return (
    <main style={mainStyle}>
      <h1 style={headingStyle}>
        Welcome to Your Next.js Site
      </h1>
      <p style={paragraphStyle}>
        A beautiful static site created with Backstage
      </p>
      <p style={subTextStyle}>
        This site was scaffolded with Backstage and deployed to GitHub Pages.
      </p>
      <p style={subTextStyle}>
        Built with Next.js and React. ⚛️
      </p>
      <div style={cardStyle}>
        <h2>Getting Started</h2>
        <p>Edit <code>app/page.js</code> to customize this page.</p>
        <p>Your site is automatically deployed to GitHub Pages!</p>
        <p style={smallTextStyle}>
          Ready to build something amazing! ���
        </p>
      </div>
    </main>
  );
}

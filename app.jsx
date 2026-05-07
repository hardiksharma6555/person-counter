// Main App composition + mount

function App() {
  return (
    <div className="min-h-screen">
      <Navbar/>
      <main>
        <Hero/>
        <StatsStrip/>
        <LiveDemo/>
        <UseCases/>
        <VerdictAnatomy/>
        <Tutorial1/>
        <Pipeline/>
        <Capabilities/>
        <Tutorial2/>
        <Gallery/>
        <HeatmapShowcase/>
        <Comparison/>
        <Tutorial3/>
        <Industries/>
        <Alerts/>
        <APISection/>
        <Compliance/>
        <Testimonials/>
        <Pricing/>
        <FAQ/>
        <FinalCTA/>
      </main>
      <Footer/>
      <FloatingCTA/>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);

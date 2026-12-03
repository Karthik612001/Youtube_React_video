function App() {
  return (
    <main className="page">
      <header className="topbar">
        <div className="brand"><span className="play">▶</span> YouTube Demo</div>
      </header>

      <section className="content">
        <h1>My First Video Page</h1>
        <div className="video">
          <iframe
            src="https://www.youtube-nocookie.com/embed/jfKfPfyJRdk"
            title="YouTube demo video"
            allow="accelerometer; autoplay; clipboard-write; encryptehhhh
            hd-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <h2>Live Music Radio</h2>
        <p>A simple one-page React website for DevOps practice.</p>
      </section>
    </main>
  );
}

export default App;

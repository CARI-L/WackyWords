function Home() {
  return (
    <div className="home">
      <h2>Welcome to Wacky Words!</h2>
      <p>Get ready to have some fun with words!</p>

      <div className="nav">
        <div>
            <button className="play" onClick={() => window.location.href = '/play'}>
            PLAY
            </button>
        </div>
        <div>
            <button className="create" onClick={() => window.location.href = '/create'}>
            CREATE
            </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
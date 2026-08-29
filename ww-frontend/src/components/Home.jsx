function Home() {
  return (
    <div className="home">
      <h2>Welcome to Wacky Words!</h2>
      <p>Get ready to have some fun with words!</p>

      <div className="nav">
        <div>
            <button className="read" onClick={() => window.location.href = '/read'}>
            READ
            </button>
        </div>
        <div>
            <button className="write" onClick={() => window.location.href = '/write'}>
            WRITE
            </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
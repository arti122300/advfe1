import React from "react";

function Main() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <div className="content">
            <h1>Duty After School</h1>
            <p>
              Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan,
              Departemen Pertahanan mulai merekrut lebih banyak tentara,
              termasuk siswa sekolah menengah. Mereka pun segera menjadi pejuang
              garis depan dalam perang.
            </p>
          </div>
          <div className="buttons">
            <div className="left-button flex">
              <button className="button primary">Main</button>
              <button className="button secondary flex">
                <img src="/info.png" alt="info" />
                Selengkapnya
              </button>
              <span className="button disabled">18+</span>
            </div>
            <button className="button disabled sound">
              <img src="/sound.png" alt="sound-off" />
            </button>
          </div>
        </div>
      </section>
      <section className="hero2">
        <h3>Melanjutkan Tonton Film</h3>
        <div className="film-row">
          <div className="film-card">
            <img src="/film1.png" alt="Don't Look Up" />
            <div className="info">
              <p className="md:text-sm">Don't Look Up</p>
              <span>
                <img src="/star.png" alt="rating" />
                4.5/5
              </span>
            </div>
          </div>
          <div className="film-card">
            <img src="/film2.png" alt="All of Us Are Dead" />
            <div className="info">
              <p className="md:text-sm">All of Us Are Dead</p>
              <span>
                <img src="/star.png" alt="rating" />
                4.2/5
              </span>
            </div>
          </div>
          <div className="film-card">
            <img src="/film3.png" alt="Blue Lock" />
            <div className="info">
              <p className="md:text-sm">Blue Lock</p>
              <span>
                <img src="/star.png" alt="rating" />
                4.6/5
              </span>
            </div>
          </div>
          <div className="film-card">
            <img src="/film4.png" alt="A Man Called Otto" />
            <div className="info">
              <p className="md:text-sm">A Man Called Otto</p>
              <span>
                <img src="/star.png" alt="rating" />
                4.4/5
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="hero3">
        <h3>Top Rating Film dan Series Hari ini</h3>
        <div className="movie-today">
          <img src="/mv1.png" alt="movie-today" />
          <img src="/mv2.png" alt="movie-today" />
          <img src="/mv3.png" alt="movie-today" />
          <img src="/mv4.png" alt="movie-today" />
          <img src="/mv5.png" alt="movie-today" />
        </div>
      </section>

      <section className="hero4">
        <h3>Film Trending</h3>
        <div className="Film-trending">
          <img src="/FT1.png" alt="" />
          <img src="/FT2.png" alt="" />
          <img src="/FT3.png" alt="" />
          <img src="/FT4.png" alt="" />
          <img src="/FT5.png" alt="" />
        </div>
      </section>

      <section className="hero5">
        <h3>Rilis Baru</h3>
        <div className="rilis-baru">
          <img src="/FT5.png" alt="" />
          <img src="/RB2.png" alt="" />
          <img src="/mv5.png" alt="" />
          <img src="/mv4.png" alt="" />
          <img src="/RB5.png" alt="" />
        </div>
      </section>
    </main>
  );
}

export default Main;

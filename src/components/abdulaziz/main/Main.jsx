import "./Main.css";

const Main = ({ aimage, btn }) => {
  return (
    <main>
      <div className="banner">
        <h1 className="main__h1">Ice</h1>
        <h2 className="main__h2">cream</h2>
        <img className="image" src={aimage} />
        <p className="banner__text">
          Suspendisse consequat bibendum dui at finibus. Nullam turpis <br />{" "}
          purus, interdum in odio eget, pretium vestibulum tellus. Nunc <br />{" "}
          eleifend elit arcu, et maximus nisi.
        </p>
        <button>{btn}</button>
      </div>
    </main>
  );
};

export default Main;

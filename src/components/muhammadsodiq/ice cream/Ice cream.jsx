import "./Ice cream.css";

const IceCream = ({ title, cart }) => {
  return (
    <div className="ice-cream">
      <h1 className="ice-cream--title">{title}</h1>
      <div className="ice-cream__cont">
        {cart.map((cake, index) => {
          return (
            <div className="ice-cream__cart" key={index}>
              <img className="ice-cream__cart--img" src={cake.img} alt="" />
              <h3 className="ice-cream__cart--title">{cake.title}</h3>
              <p>{cake.cost}</p>
              <img src={cake.stars} className="stars" alt="" />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default IceCream;

import "./Package price.css";

const Partners = ({ title, cont, des }) => {
  return (
    <div className="price">
      <h1 className="title">{title}</h1>
      <div className="price__cont">
        {cont.map((price, index) => {
          return (
            <div className="price__cart" key={index}>
              <h3 className="price__cart--title">{price.title}</h3>
              <h1>{price.cost}</h1>
              <div className="price__cart--line"></div>
              <ul>
                {des.map((item, index) => {
                  return (
                    <li key={index}>
                      <p>{item}</p>
                    </li>
                  );
                })}
              </ul>

              <button className="price__cart--btn">Choose Plan</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Partners;

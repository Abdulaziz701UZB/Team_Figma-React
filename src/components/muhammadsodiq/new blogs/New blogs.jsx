import "./New blogs.css";

const NewBlogs = ({ cont }) => {
  return (
    <div className="blogs">
      <h1 className="blogs--title">Our News Blogs</h1>
      <div className="blogs__cont">
        {cont.map((cart, index) => {
          return (
            <div className="blogs__cart" key={index}>
              <h2>{cart.title}</h2>
              <p>
                {cart.des} {cart.des2}
              </p>
              <button>{cart.btn}</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default NewBlogs;

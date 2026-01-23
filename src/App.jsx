import Header from "./components/abdulaziz/header/Header";

const nav = ["Home", "Menu", "Pages", "Shop", "Blogs", "Contact Us"];
import Sweeny from "./assets/Sweeny.png";

import Main from "./components/abdulaziz/main/Main";
import Proin from "./components/abdulaziz/proin/Proin";

import Online from "./components/abdulbosit/online/Online";
import Yummy from "./components/abdulbosit/yummy/Yummy";

import Partners from "./components/akbarshox/partners/Parners";
import Special from "./components/akbarshox/special/Special";

import IceCream from "./components/muhammadsodiq/ice cream/Ice cream";
import NewBlogs from "./components/muhammadsodiq/new blogs/New blogs";
import Packageprice from "./components/muhammadsodiq/package price/Package price";

import Celebrate from "./components/rahmatullo/celebrate/Celebrate";
import Vanilla from "./components/rahmatullo/vanilla/Vanilla";
import SpecialMenu from "./components/rahmatullo/special menu/Special Menu";

import iceCreamimg1 from "./assets/ice-cream-cart-img1.jpg";
import iceCreamimg2 from "./assets/ice-cream-cart-img2.jpg";
import iceCreamimg3 from "./assets/ice-cream-cart-img3.webp";
import IceCreamStarts from "./assets/ice-cream-cart-star.png";

const iceCream__cart = [
  {
    img: iceCreamimg1,
    title: "Flavoured Cakes",
    cost: "$55.00",
    stars: IceCreamStarts,
  },

  {
    img: iceCreamimg2,
    title: "Delicious birthday Cakes",
    cost: "$55.00",
    stars: IceCreamStarts,
  },

  {
    img: iceCreamimg3,
    title: "Whipped Cream Mille",
    cost: "$55.00",
    stars: IceCreamStarts,
  },
];

const price__cont = [
  {
    title: "Birthday",
    cost: "$59.99",
  },

  {
    title: "Wedding",
    cost: "$79.99",
  },

  {
    title: "Nighty Party",
    cost: "$89.99",
  },
];

const price__cont__des = [
  "Savor the Taste Elegance",
  "When Only Best Will Do",
  "The Art of Cake Perfected",
  "Where Luxury Confection",
  "Elevate Cake Experience",
];

const blogs = [
  {
    title: "Turning Ordinary Moments Extraordinary",
    des: "Suspendisse fringilla vestibulum velit non rhoncus.",
    des2: "Proin dignissim non lorem a hendrerit.",
    btn: "Read More",
  },

  {
    title: "Turning Ordinary Moments Extraordinary",
    des: "Suspendisse fringilla vestibulum velit non rhoncus.",
    des2: "Proin dignissim non lorem a hendrerit.",
    btn: "Read More",
  },

  {
    title: "Turning Ordinary Moments Extraordinary",
    des: "Suspendisse fringilla vestibulum velit non rhoncus.",
    des2: "Proin dignissim non lorem a hendrerit.",
    btn: "Read More",
  },
];

const App = () => {
  return (
    <div className="container">
      <Header />
      <Main />
      <Proin />

      <Online />
      <Yummy />

      <Partners />
      <Special />

      <IceCream title={"Ice Creams scoops"} cart={iceCream__cart} />
      <NewBlogs cont={blogs} />
      <Packageprice
        title={"Our Package Price"}
        cont={price__cont}
        des={price__cont__des}
      />

      <Celebrate />
      <Vanilla />
      <SpecialMenu />
    </div>
  );
};

export default App;

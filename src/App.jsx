import Header from "./components/abdulaziz/header/Header";

const nav = ["Home", "Menu", "Pages", "Shop", "Blogs", "Contact Us"];
import Sweeny from "./assets/Sweeny.png";

import Main from "./components/abdulaziz/main/Main";

import Juice from "./assets/Juice.png";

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

const App = () => {
  return (
    <div className="container">
      <Header nav={nav} img={Sweeny} btn={"Get In Touch"} />
      <Main aimage={Juice} btn={"Shop Now"} />
      <Proin />

      <Online />
      <Yummy />

      <Partners />
      <Special />

      <IceCream />
      <NewBlogs />
      <Packageprice />

      <Celebrate />
      <Vanilla />
      <SpecialMenu />
    </div>
  );
};

export default App;

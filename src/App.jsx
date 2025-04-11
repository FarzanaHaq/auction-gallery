import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Banner from "./components/Banner/Banner";
import Bids from "./components/Bids/Bids";
import Fav from "./components/Fav/Fav";
import { ToastContainer, toast } from "react-toastify";
import Footer from "./components/Footer/Footer";
function App() {
  const [count, setCount] = useState([]);
  const [price, setPrice] = useState(0);

  function handleBookmark(bid, two) {
    setCount([...count, bid]);
    let newPrice = price + two;
    setPrice(newPrice);
    toast("Bid Added");
  }

  function deleteBookmark(id) {
    const newCount = count.filter((c) => c.id !== id);
    setCount(newCount);
    const findPrice = count.find((c) => c.id === id);
    const newPrice = price - findPrice.currentBidPrice;
    setPrice(newPrice);
  }

  return (
    <div>
      <Header></Header>
      <Banner></Banner>
      <div className="bg-blue-100">
        <div className="max-w-7xl mx-auto ">
          <h1 className="text-[#0E2954] text-3xl font-medium pt-[130px]">
            Active Auctions
          </h1>
          <p className="text-xl font-normal text-[#000000] mt-[20px]  pb-[30px]">
            Discover and bid on extraordinary items
          </p>
        </div>
      </div>
      <div className="bg-blue-100">
        <div className="flex max-w-7xl mx-auto gap-10 pb-24">
          <Bids handleBookmark={handleBookmark}></Bids>
          <Fav
            count={count}
            price={price}
            deleteBookmark={deleteBookmark}
          ></Fav>
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
}

export default App;

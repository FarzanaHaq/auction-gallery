import { GoHeart } from "react-icons/go";
import { RxCross2 } from "react-icons/rx";

const Fav = ({ count = [], price, deleteBookmark }) => {
  return (
    <div className=" bg-white w-[455px] rounded-3xl mt-10">
      <div className="">
        <div className="flex items-center justify-center mt-8 gap-2 mb-8">
          <h1 className="text-2xl mt-1">
            <GoHeart />
          </h1>
          <p className="text-[#0E2954] text-2xl font-medium">Favorite Items</p>
        </div>
        {count.length === 0 && (
          <div>
            <h1 className="text-center mt-10 text-[19px] font-normal">
              No favorites yet
            </h1>
            <p className="text-center mt-5 text-[15px]">
              {" "}
              Click the heart icon on any item <br />
              to add it to your favorites
            </p>
          </div>
        )}

        {count.map((c) => (
        
          <div className="flex justify-between mt-5 px-5">
            <div className="flex justify-between">
            <div>
              <img className="w-[86px] h-[76px] object-cover mr-10" src={c.image} alt="image" />
            </div>
            <div>
              <h1>{c.title}</h1>
              <div className="flex items-center gap-6 mt-3">
                <p>${c.currentBidPrice}</p>
                <p>Bids: {c.bidsCount}</p>
              </div>
            </div>
            </div>
            <div className="hello">
              <button onClick={() => deleteBookmark(c.id)}>
                <RxCross2 />
              </button>
            </div>
          </div>
        ))}
        <div className="flex justify-between items-center mt-12 px-10">
          <p className="text-black text-[18px] font-normal">
            Total bids Amount:
          </p>
          <p className=" text-[18px] font-normal">${price}</p>
        </div>
      </div>
    </div>
  );
};

export default Fav;

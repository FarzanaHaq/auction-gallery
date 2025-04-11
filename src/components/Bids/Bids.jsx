import { useEffect, useState } from "react";
import { FaRegHeart } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";

const Bids = ({ handleBookmark, redBtn }) => {
  const [bids, setBids] = useState([]);
  useEffect(() => {
    fetch("bid.json")
      .then((res) => res.json())
      .then((data) => setBids(data));
  }, []);

  return (
    <div className="w-[800px] bg-white rounded-3xl p-8 mt-10">
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>items</th>
              <th>Current Bid</th>
              <th>Time Left</th>
              <th>Bid now</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {bids.map((bid) => (
              <tr key={bid.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={bid.image}
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{bid.title}</div>
                    </div>
                  </div>
                </td>
                <td>${bid.currentBidPrice}</td>
                <td>{bid.timeLeft}</td>
                <th>
                  <button
                    onClick={() => handleBookmark(bid, bid.currentBidPrice)}
                    className="ml-5"
                  >
                    <FaRegHeart />
                  </button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Bids;

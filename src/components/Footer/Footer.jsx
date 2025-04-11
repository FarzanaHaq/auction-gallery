import React from "react";

const Footer = () => {
  return (
    <div className="py-24">
      <div className=" text-2xl flex justify-center">
        <p className="text-blue-700 mr-0">Auction</p>
        <p className="text-yellow-400 ml-0">Gallery</p>
      </div>
      <div className="flex justify-center mt-5 gap-4">
        <p className="text-[20px] font-normal">Bid.</p>
        <p className="text-[20px] font-normal">Win.</p>
        <p className="text-[20px] font-normal">Won.</p>
      </div>
      <div className="flex justify-center mt-5 gap-10">
        <a className="font-normal text-[18px] text-[#000000]">Home</a>

        <a className="font-normal text-[18px] text-[#000000]">Auctions</a>

        <a className="font-normal text-[18px] text-[#000000]">Categories</a>

        <a className="font-normal text-[18px] text-[#000000]">How to work</a>
      </div>
      <p className="text-center mt-5">© 2025 AuctionHub. All rights reserved.</p>
    </div>
  );
};

export default Footer;

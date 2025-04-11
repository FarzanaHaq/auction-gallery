const Banner = () => {
  return (
    <div>
      <div
        className="hero justify-start min-h-screen bg-left"
        style={{
          backgroundImage: "url('https://i.ibb.co.com/GgtyBXN/Banner-min.jpg')",
          backgroundPosition: "left bottom", // Positions image at bottom left
      backgroundRepeat: "no-repeat", // Prevents repeating
      backgroundSize: "cover",
        }}
      >
        <div className="h"></div>
        <div className="ml-16 max-w-7xl">
          <h1 className="mb-5 text-5xl font-bold text-white">
            Bid on Unique Items from <br /> Around the World
          </h1>
          <p className="mb-5 text-white">
            Discover rare collectibles, luxury goods, and vintage <br />{" "}
            treasures in our curated auctions
          </p>
          <button className="btn bg-white rounded-full">
            Explore Auctions
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { fetchCoins } from "./src/redux/thunks";

const CryptoTracking = () => {
  const { coins, currency, loading, error } = useSelector(
    (state) => state.crypto
  );

  const dispatch = useDispatch();

  const [search, setSearch] = useState("");

  const handleInput = (e) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    dispatch(fetchCoins(currency));
  }, []);

  if (loading) return <>Loading ....</>;
  if (error) return <>Error: {error}</>;

  return (
    <div className="bg-white min-h-screen p-4 mt-8">
      <h1 className="font-bold text-center text-xl">
        Crypto Currency Price Tracking
      </h1>

      <div className="flex justify-center my-4">
        <input
          type="text"
          placeholder="Search Here..."
          className="w-1/2 px-6 py-3 border-2 border-black mt-4"
          onChange={handleInput}
        />
      </div>

      <div className="overflow-x-auto text-center ">
        <table className="w-full text-left border-collapse mt-4">
          <thead>
            <tr className="bg-gray-100 ">
              <th className="px-4 py-2 text-center">Name</th>
              <th className="px-4 py-2 text-center">Rank</th>
              <th className="px-4 py-2 text-center">Symbol</th>
              <th className="px-4 py-2 text-center">Market Cap</th>
              <th className="px-4 py-2 text-center">Price</th>
              <th className="px-4 py-2 text-center">Available Supply</th>
            </tr>
          </thead>
          <tbody>
            {coins
              .filter((value) => {
                console.log(value);
                return value.name.toLowerCase().includes(search.toLowerCase());
              })
              .map((value) => {
                return (
                  <tr className="text-center">
                    <td>{value.name}</td>

                    <td>{value.rank}</td>

                    <td>{value.symbol}</td>

                    <td>
                      {new Intl.NumberFormat("en-US", {
                        maximumFractionDigits: 0,
                      }).format(value.marketCap)}
                    </td>

                    <td>
                      $
                      {new Intl.NumberFormat("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }).format(value.price)}
                    </td>

                    <td>{value.availableSupply}</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CryptoTracking;

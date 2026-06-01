import { useState } from "react";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import "./App.css";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [converted, setConverted] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = currencyInfo ? Object.keys(currencyInfo) : [];

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(converted);
    setConverted(amount);
  };

  const solve = () => {
    if (!currencyInfo || !currencyInfo[to]) return;
    setConverted(amount * currencyInfo[to]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-700 px-4">
      <div
        className="
        w-full
        max-w-xl
        bg-white/10
        backdrop-blur-xl
        border
        border-white/20
        rounded-3xl
        p-8
        shadow-2xl
      "
      >
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white">
            Currency Converter
          </h1>

          <p className="text-slate-300 mt-3">
            Convert currencies instantly
          </p>
        </div>

        {/* From */}
        <InputBox
          label="From"
          amount={amount}
          onAmountChange={setAmount}
          currencyOptions={options}
          selectCurrency={from}
          onCurrencyChange={setFrom}
        />

        {/* Swap Button */}
        <div className="flex justify-center my-5">
          <button
            onClick={swap}
            className="
              w-14
              h-14
              rounded-full
              bg-blue-600
              text-white
              text-2xl
              shadow-lg
              hover:bg-blue-700
              hover:scale-110
              transition-all
              duration-300
            "
          >
            ⇅
          </button>
        </div>

        {/* To */}
        <InputBox
          label="To"
          amount={converted}
          currencyOptions={options}
          selectCurrency={to}
          onCurrencyChange={setTo}
        />

        {/* Convert Button */}
        <button
          onClick={solve}
          className="
            w-full
            mt-6
            py-4
            rounded-2xl
            font-semibold
            text-lg
            text-white
            bg-gradient-to-r
            from-purple-600
            to-blue-600
            hover:scale-[1.02]
            transition-all
            duration-300
            shadow-lg
          "
        >
          Convert {from} to {to}
        </button>

        {/* Result */}
        {converted > 0 && (
          <div className="mt-6 p-5 rounded-2xl bg-white/10 border border-white/20 text-center">
            <p className="text-slate-300">
              1 {from} = {currencyInfo?.[to]?.toFixed(4)} {to}
            </p>

            <h2 className="text-4xl font-bold text-white mt-3">
              {converted.toFixed(2)} {to}
            </h2>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
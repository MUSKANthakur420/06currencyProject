import React from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  currencyOptions = [],
  selectCurrency,
  onCurrencyChange,
  className = "",
}) {
  return (
    <div
      className={`
      bg-white/90
      rounded-2xl
      p-5
      mb-4
      flex
      justify-between
      items-center
      shadow-lg
      border
      border-white/30
      hover:shadow-xl
      transition-all
      duration-300
      ${className}
    `}
    >
      <div className="flex flex-col gap-2">
        <p className="text-sm text-slate-500 font-medium">
          {label}
        </p>

        <input
          type="number"
          value={amount || ""}
          placeholder="Enter Amount"
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
          className="
            bg-transparent
            outline-none
            text-2xl
            font-bold
            w-36
            text-slate-800
          "
        />
      </div>

      <div className="flex flex-col items-end gap-2">
        <span className="text-xs text-slate-500 uppercase">
          Currency
        </span>

        <select
          value={selectCurrency}
          onChange={(e) =>
            onCurrencyChange && onCurrencyChange(e.target.value)
          }
          className="
            bg-slate-100
            hover:bg-slate-200
            rounded-xl
            px-4
            py-2
            cursor-pointer
            font-semibold
            outline-none
            transition-all
          "
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
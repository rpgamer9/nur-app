import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "../../hooks/useTranslation";
import {
  calculateZakatPreciousMetals,
  calculateZakatCash,
  calculateZakatIncome,
  calculateZakatAgriculture,
  calculateZakatBusiness,
  calculateZakatLivestock,
  getCurrentGoldPrice,
  ZAKAT_TYPES,
} from "../../utils/zakatUtils";
import {
  CurrencyDollarIcon,
  CalculatorIcon,
} from "@heroicons/react/24/outline";

// Fungsi untuk mendapatkan kurs berdasarkan negara
const getCurrencyForCountry = (countryCode) => {
  const currencies = {
    ID: { code: "IDR", symbol: "Rp", rate: 1 },
    US: { code: "USD", symbol: "$", rate: 1 },
    SA: { code: "SAR", symbol: "﷼", rate: 1 },
    MY: { code: "MYR", symbol: "RM", rate: 1 },
    SG: { code: "SGD", symbol: "S$", rate: 1 },
    GB: { code: "GBP", symbol: "£", rate: 1 },
    EU: { code: "EUR", symbol: "€", rate: 1 },
    JP: { code: "JPY", symbol: "¥", rate: 1 },
    CN: { code: "CNY", symbol: "¥", rate: 1 },
    IN: { code: "INR", symbol: "₹", rate: 1 },
    PK: { code: "PKR", symbol: "₨", rate: 1 },
    BD: { code: "BDT", symbol: "৳", rate: 1 },
    TR: { code: "TRY", symbol: "₺", rate: 1 },
    RU: { code: "RUB", symbol: "₽", rate: 1 },
    BR: { code: "BRL", symbol: "R$", rate: 1 },
    ZA: { code: "ZAR", symbol: "R", rate: 1 },
    AU: { code: "AUD", symbol: "A$", rate: 1 },
    CA: { code: "CAD", symbol: "C$", rate: 1 },
  };

  return currencies[countryCode] || { code: "USD", symbol: "$", rate: 1 };
};

export default function ZakatCalculator() {
  const { t, locale } = useTranslation();
  const [zakatType, setZakatType] = useState("gold");
  const [goldPrice, setGoldPrice] = useState(1000000);
  const [inputs, setInputs] = useState({});
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [userCountryCode, setUserCountryCode] = useState("US");

  // Dapatkan currency berdasarkan negara user
  const currency = getCurrencyForCountry(userCountryCode);

  // Fungsi format currency (SATU FUNGSI)
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US", {
      style: "currency",
      currency: currency.code,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount * (currency.rate || 1));
  };

  useEffect(() => {
    loadGoldPrice();
    loadHistory();
    detectUserCountry();
  }, []);

  const detectUserCountry = () => {
    // Deteksi negara user (mock, nanti bisa pakai IP atau geolocation)
    // Untuk sekarang, default ke US
    setUserCountryCode("US");
  };

  const loadGoldPrice = async () => {
    const price = await getCurrentGoldPrice();
    setGoldPrice(price.perGram);
  };

  const loadHistory = () => {
    const saved = localStorage.getItem("zakat-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  };

  const handleCalculate = () => {
    let calculation = null;

    switch (zakatType) {
      case "gold":
      case "silver":
        calculation = calculateZakatPreciousMetals(
          parseFloat(inputs.weight) || 0,
          zakatType,
          goldPrice,
        );
        break;
      case "cash":
        calculation = calculateZakatCash(
          parseFloat(inputs.amount) || 0,
          goldPrice,
        );
        break;
      case "income":
        calculation = calculateZakatIncome(
          parseFloat(inputs.monthlyIncome) || 0,
          parseFloat(inputs.annualIncome) || 0,
          goldPrice,
        );
        break;
      case "agriculture":
        calculation = calculateZakatAgriculture(
          parseFloat(inputs.harvest) || 0,
          inputs.irrigation || "rainfed",
        );
        break;
      case "business":
        calculation = calculateZakatBusiness(
          parseFloat(inputs.assets) || 0,
          parseFloat(inputs.liabilities) || 0,
          goldPrice,
        );
        break;
      case "livestock":
        calculation = calculateZakatLivestock(
          inputs.livestockType || "goat",
          parseInt(inputs.livestockCount) || 0,
        );
        break;
    }

    setResult(calculation);

    // Save to history
    if (calculation.payable > 0) {
      const newHistory = [
        {
          date: new Date().toISOString(),
          type: zakatType,
          amount: calculation.payable,
          inputs: inputs,
        },
        ...history.slice(0, 9),
      ];

      setHistory(newHistory);
      localStorage.setItem("zakat-history", JSON.stringify(newHistory));
    }
  };

  const renderInputs = () => {
    const inputClassName =
      "w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white";

    switch (zakatType) {
      case "gold":
      case "silver":
        return (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t("zakat.weight")} (grams)
            </label>
            <input
              type="number"
              value={inputs.weight || ""}
              onChange={(e) => setInputs({ ...inputs, weight: e.target.value })}
              className={inputClassName}
              placeholder="Enter weight in grams"
            />
          </div>
        );
      case "cash":
        return (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t("zakat.amount")} ({currency.symbol})
            </label>
            <input
              type="number"
              value={inputs.amount || ""}
              onChange={(e) => setInputs({ ...inputs, amount: e.target.value })}
              className={inputClassName}
              placeholder={`Enter amount in ${currency.code}`}
            />
          </div>
        );
      case "income":
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("zakat.monthlyIncome")} ({currency.symbol})
              </label>
              <input
                type="number"
                value={inputs.monthlyIncome || ""}
                onChange={(e) =>
                  setInputs({ ...inputs, monthlyIncome: e.target.value })
                }
                className={inputClassName}
                placeholder="Monthly income"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("zakat.annualIncome")} ({currency.symbol}){" "}
                {t("zakat.optional")}
              </label>
              <input
                type="number"
                value={inputs.annualIncome || ""}
                onChange={(e) =>
                  setInputs({ ...inputs, annualIncome: e.target.value })
                }
                className={inputClassName}
                placeholder="Annual income (optional)"
              />
            </div>
          </div>
        );
      case "agriculture":
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("zakat.harvest")} (kg)
              </label>
              <input
                type="number"
                value={inputs.harvest || ""}
                onChange={(e) =>
                  setInputs({ ...inputs, harvest: e.target.value })
                }
                className={inputClassName}
                placeholder="Harvest amount in kg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("zakat.irrigation")}
              </label>
              <select
                value={inputs.irrigation || "rainfed"}
                onChange={(e) =>
                  setInputs({ ...inputs, irrigation: e.target.value })
                }
                className={inputClassName}
              >
                <option value="rainfed">{t("zakat.rainfed")} (10%)</option>
                <option value="irrigated">{t("zakat.irrigated")} (5%)</option>
              </select>
            </div>
          </div>
        );
      case "business":
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("zakat.assets")} ({currency.symbol})
              </label>
              <input
                type="number"
                value={inputs.assets || ""}
                onChange={(e) =>
                  setInputs({ ...inputs, assets: e.target.value })
                }
                className={inputClassName}
                placeholder="Total assets"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("zakat.liabilities")} ({currency.symbol})
              </label>
              <input
                type="number"
                value={inputs.liabilities || ""}
                onChange={(e) =>
                  setInputs({ ...inputs, liabilities: e.target.value })
                }
                className={inputClassName}
                placeholder="Total liabilities"
              />
            </div>
          </div>
        );
      case "livestock":
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("zakat.livestockType")}
              </label>
              <select
                value={inputs.livestockType || "goat"}
                onChange={(e) =>
                  setInputs({ ...inputs, livestockType: e.target.value })
                }
                className={inputClassName}
              >
                <option value="goat">{t("zakat.goat")}</option>
                <option value="cow">{t("zakat.cow")}</option>
                <option value="camel">{t("zakat.camel")}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t("zakat.livestockCount")}
              </label>
              <input
                type="number"
                value={inputs.livestockCount || ""}
                onChange={(e) =>
                  setInputs({ ...inputs, livestockCount: e.target.value })
                }
                className={inputClassName}
                placeholder="Number of livestock"
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center space-x-2 mb-4">
        <CalculatorIcon className="w-6 h-6 text-primary-600" />
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          {t("zakat.calculator")}
        </h2>
      </div>

      {/* Currency Info */}
      <div className="mb-4 p-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm text-gray-600 dark:text-gray-400">
        Currency: {currency.code} ({currency.symbol})
      </div>

      {/* Zakat Type Selection */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
        {Object.keys(ZAKAT_TYPES).map((type) => (
          <button
            key={type}
            onClick={() => setZakatType(type)}
            className={`p-2 rounded-xl text-sm transition-colors text-white ${
              zakatType === type
                ? "bg-primary-600"
                : "bg-gray-600 hover:bg-gray-700"
            }`}
          >
            {ZAKAT_TYPES[type][locale] || ZAKAT_TYPES[type].en}
          </button>
        ))}
      </div>

      {/* Input Fields */}
      <div className="space-y-4 mb-6">{renderInputs()}</div>

      {/* Calculate Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleCalculate}
        className="w-full bg-gradient-to-r from-primary-600 to-primary-400 text-white py-3 rounded-xl font-medium"
      >
        {t("zakat.calculate")}
      </motion.button>

      {/* Result */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-6 p-4 rounded-xl ${
            result.payable > 0
              ? "bg-green-50 dark:bg-green-900/20"
              : "bg-yellow-50 dark:bg-yellow-900/20"
          }`}
        >
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            {t("zakat.payable")}:
          </p>
          <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            {typeof result.payable === "number"
              ? formatCurrency(result.payable)
              : result.payable}
          </p>
          {result.nisab && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              {t("zakat.nisab")}: {formatCurrency(result.nisab)}
            </p>
          )}
          {result.message && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {result.message}
            </p>
          )}
        </motion.div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="mt-6">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            {t("zakat.history")}
          </h3>
          <div className="space-y-2">
            {history.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-sm"
              >
                <span className="text-gray-600 dark:text-gray-400">
                  {new Date(item.date).toLocaleDateString()}
                </span>
                <span className="font-medium text-primary-600 dark:text-primary-400">
                  {formatCurrency(item.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

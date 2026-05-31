import { useState } from "react";
import "./App.css";

function App() {
  const CURRENCY_API = "https://api.exchangerate-api.com/v4/latest/RUB";

  const [enteringСurrency, setEnteringСurrency] = useState(""); //Поле куда вводится валюта
  const [roosevelt, setRoosevelt] = useState(""); //Поле результата
  const [fromСurrency, setFromCurency] = useState('RUB'); //Из какой валюты перевод(но думаю вместо null указать начальную какую нибудь)
  const [toСurrency, setToCurrency] = useState('USD'); //В какую валюту перевожу(но думаю вместо null указать начальную какую нибудь)
  const [currencyInformation, setCurrencyInformation] = useState(null); // Тут храним курсы валют, полученные от API


  const clickButton = () => {
    setRoosevelt('')

    const cahe = localStorage.getItem('key')
    if(cahe && Date.now-timestamp < 5*60){
      return cahe
    } else{
      async function fetchServerData() {
        try {
          const responce = await fetch(CURRENCY_API);
          if (!responce.ok) {
            throw new Error(`Ошибка сервера: ${responce.status}`);
          }
          const data = await responce.json();
          setCurrencyInformation(data.retes);
          const rateForm = data.rates[fromСurrency];
          const rateTo = data.rates[toСurrency];
          const amount = parseFloat(enteringСurrency);
          const converted = amount * (rateTo / rateForm);
          setRoosevelt(converted.toFixed(2));
          console.log("Полученные данные:", data.rates);
        } catch (error) {
          console.error("Ошибка при загрузке данных:", error);
        }
      }
      fetchServerData();
    }
    
  };
  return (
    <>
      <input
        type="text"
        value={enteringСurrency}
        onChange={(e) => {
          setEnteringСurrency(e.target.value);
        }}
        placeholder="Веедите валюту которую хотите конвертировать сюда"
      />
      <input
        type="text"
        value={roosevelt}
        onChange={(e) => {
          setRoosevelt(e.target.value);
        }}
        placeholder="Тут появиться результат"
      />
      <select
        value={fromСurrency}
        onChange={(e) => setFromCurency(e.target.value)}
      >
        <option value="RUB">RUB</option>
      </select>
      <select
        value={toСurrency}
        onChange={(e) => setToCurrency(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="CNY">CNY</option>
      </select>

      <button onClick={clickButton}>Конвертировать</button>
    </>
  );
}

export default App;

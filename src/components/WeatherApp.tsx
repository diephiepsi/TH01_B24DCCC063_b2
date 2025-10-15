import React, { useState } from "react";
import axios from "axios";

interface WeatherData {
  temp_C: string;
  weatherDesc: { value: string }[];
}

const WeatherApp: React.FC = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);

  const fetchWeather = async () => {
    try {
      const res = await axios.get(`https://wttr.in/${city}?format=j1`);
      setWeather(res.data.current_condition[0]);
    } catch (err) {
      alert("Không tìm thấy thành phố hoặc lỗi kết nối!");
    }
  };

  return (
    <div>
      <h2>🌤️ Ứng dụng Thời tiết</h2>
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Nhập tên thành phố..."
      />
      <button onClick={fetchWeather}>Xem thời tiết</button>

      {weather && (
        <div style={{ marginTop: "10px" }}>
          <p>Nhiệt độ: {weather.temp_C}°C</p>
          <p>Tình trạng: {weather.weatherDesc[0].value}</p>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;

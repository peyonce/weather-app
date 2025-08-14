export interface CurrentWeather {
  city: string;
  temperature: number;
  iconUrl: string;
  description: string;
  wind: number;
  humidity: number;
}

export interface ForecastItem {
  date: string;
  temperature: number;
  iconUrl: string;
  description: string;
  wind: number;
  humidity: number;
}

const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;

export async function fetchWeatherByCity(city: string): Promise<{
  current: CurrentWeather;
  forecast: ForecastItem[];
}> {
  if (!API_KEY) {
    throw new Error("VITE_OPENWEATHER_KEY is not set in your environment variables.");
  }

  const resCurrent = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&appid=${API_KEY}&units=metric`
  );

  if (!resCurrent.ok) {
    throw new Error(`Failed to fetch current weather for ${city}`);
  }

  const dataCurrent = await resCurrent.json();


  const resForecast = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(
      city
    )}&appid=${API_KEY}&units=metric`
  );

  if (!resForecast.ok) {
    throw new Error(`Failed to fetch forecast for ${city}`);
  }

  const dataForecast = await resForecast.json();

  const current: CurrentWeather = {
    city: dataCurrent.name,
    temperature: dataCurrent.main.temp,
    iconUrl: `https://openweathermap.org/img/wn/${dataCurrent.weather[0].icon}@2x.png`,
    description: dataCurrent.weather[0].description,
    wind: dataCurrent.wind.speed,
    humidity: dataCurrent.main.humidity,
  };


  const forecast: ForecastItem[] = dataForecast.list
    .filter((_: any, index: number) => index % 8 === 0)
    .map((item: any) => ({
      date: item.dt_txt,
      temperature: item.main.temp,
      iconUrl: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
      description: item.weather[0].description,
      wind: item.wind.speed,
      humidity: item.main.humidity,
    }));

  return { current, forecast };
}

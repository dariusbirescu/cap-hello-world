module.exports = class HelloService {
    hello(req) {
        const name = req.data.name || 'World';
        return `Hello, ${name}!`;
    }

    async helloMoon(req) {
        const { timestamp } = req.data;
        if (!timestamp) return 'hello moon';
        return `hello moon ${timestamp}`;
    }

    async weather(req) {
        const { location } = req.data;
        if (!location) return req.reject(400, 'Location is required');

        // Geocode the location using Open-Meteo's geocoding API
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1`;
        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            return req.reject(404, `Location "${location}" not found`);
        }

        const { latitude, longitude, name } = geoData.results[0];

        // Fetch current weather from Open-Meteo
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code`;
        const weatherRes = await fetch(weatherUrl);
        const weatherData = await weatherRes.json();

        const current = weatherData.current;
        return `Weather in ${name}: ${current.temperature_2m}°C, wind ${current.wind_speed_10m} km/h`;
    }

    quote() {
        const quotes = [
            '"Any fool can write code that a computer can understand. Good programmers write code that humans can understand." — Martin Fowler',
            '"First, solve the problem. Then, write the code." — John Johnson',
            '"Experience is the name everyone gives to their mistakes." — Oscar Wilde',
            '"Code is like humor. When you have to explain it, it\'s bad." — Cory House',
            '"Fix the cause, not the symptom." — Steve Maguire',
            '"Simplicity is the soul of efficiency." — Austin Freeman',
            '"Make it work, make it right, make it fast." — Kent Beck',
            '"Clean code always looks like it was written by someone who cares." — Robert C. Martin',
            '"Programming isn\'t about what you know; it\'s about what you can figure out." — Chris Pine',
            '"The best error message is the one that never shows up." — Thomas Fuchs',
        ];
        return quotes[Math.floor(Math.random() * quotes.length)];
    }
}

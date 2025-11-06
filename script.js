const API_KEY = '3a6e7c9d8f4b2a1e5c3d7f9a2b4e6c8d'; // Demo key for simulation
const cityInput = document.getElementById('cityInput');
const getWeatherBtn = document.getElementById('getWeatherBtn');
const weatherDisplay = document.getElementById('weatherDisplay');
const errorMessage = document.getElementById('errorMessage');

// Weather data simulator for demo purposes
const weatherDataSimulator = (city) => {
    const temperatures = [15, 18, 22, 25, 28, 32, 35, 38, 12, 8];
    const humidities = [40, 55, 60, 65, 70, 75, 80, 85, 45, 50];
    const rainChances = [10, 20, 30, 40, 50, 60, 70, 80, 5, 15];

    const temp = temperatures[Math.floor(Math.random() * temperatures.length)];
    const humidity = humidities[Math.floor(Math.random() * humidities.length)];
    const rain = rainChances[Math.floor(Math.random() * rainChances.length)];

    return {
        city: city,
        temperature: temp,
        humidity: humidity,
        rainChance: rain
    };
};

const getSeasonAdvice = (temp, humidity, rain) => {
    let advice = '';

    if (temp < 15) {
        advice = 'ठंड का मौसम है। गर्म कपड़े पहनें और गर्म पेय पदार्थों का सेवन करें। बाहर निकलते समय जैकेट जरूर पहनें।';
    } else if (temp >= 15 && temp < 25) {
        advice = 'मौसम सुहावना है। हल्के कपड़े पहनें और बाहर घूमने का आनंद लें। यह समय बाहरी गतिविधियों के लिए उपयुक्त है।';
    } else if (temp >= 25 && temp < 35) {
        advice = 'गर्मी का मौसम है। हल्के और सूती कपड़े पहनें, खूब पानी पिएं और धूप से बचें। सनस्क्रीन लगाना न भूलें।';
    } else {
        advice = 'बहुत गर्मी है। दोपहर में बाहर न निकलें, पानी की कमी न होने दें और AC या पंखे का उपयोग करें।';
    }

    if (rain > 50) {
        advice += ' बारिश की संभावना अधिक है, छाता साथ रखें।';
    } else if (rain > 30) {
        advice += ' बारिश हो सकती है, सावधान रहें।';
    }

    if (humidity > 70) {
        advice += ' नमी अधिक है, हल्के कपड़े पहनें।';
    }

    return advice;
};

const displayWeather = (data) => {
    document.getElementById('cityName').textContent = data.city;
    document.getElementById('temperature').textContent = `${data.temperature}°C`;
    document.getElementById('humidity').textContent = `${data.humidity}%`;
    document.getElementById('rainChance').textContent = `${data.rainChance}%`;

    const advice = getSeasonAdvice(data.temperature, data.humidity, data.rainChance);
    document.getElementById('seasonAdvice').textContent = advice;

    weatherDisplay.classList.remove('hidden');
    errorMessage.classList.add('hidden');
};

const showError = (message) => {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
};

const getWeather = async () => {
    const city = cityInput.value.trim();

    if (!city) {
        showError('कृपया शहर का नाम दर्ज करें!');
        return;
    }

    try {
        // Simulate API call with demo data
        getWeatherBtn.textContent = 'Loading...';
        getWeatherBtn.disabled = true;

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));

        const weatherData = weatherDataSimulator(city);
        displayWeather(weatherData);

        getWeatherBtn.textContent = 'Get Weather';
        getWeatherBtn.disabled = false;
    } catch (error) {
        showError('मौसम की जानकारी प्राप्त करने में त्रुटि हुई। कृपया पुनः प्रयास करें।');
        getWeatherBtn.textContent = 'Get Weather';
        getWeatherBtn.disabled = false;
    }
};

getWeatherBtn.addEventListener('click', getWeather);

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getWeather();
    }
});

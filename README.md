# Weatherly – COMP3123 Lab Test 2

## Student Information

- **Name:** Nicole Diamantino
- **Student ID:** 101394035
- **Course:** COMP3123 – Full Stack Development I
- **Assignment:** Lab Test 2

## Project Description

Weatherly is a responsive weather application built using React. It allows users to search for cities worldwide and retrieve current weather information through the OpenWeatherMap API.

The application features a modern blue gradient interface with translucent cards and weather icons.

## Features

- Search weather by city name
- Current temperature in Celsius
- Weather conditions and icons
- Feels-like temperature
- Minimum and maximum temperatures
- Humidity and atmospheric pressure
- Wind speed and direction
- Visibility and cloudiness
- Sunrise and sunset times
- Loading and error handling
- Responsive design

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- Axios
- RxJS
- Lucide React
- OpenWeatherMap API
- Vercel

## API Integration

The application uses the OpenWeatherMap Current Weather API.

Endpoint:

`https://api.openweathermap.org/data/2.5/weather`

Axios is used to retrieve weather data, while RxJS observables manage the API response. React hooks and props are used to manage application state and pass data between components.

## Installation and Setup

1. Clone the GitHub repository.
2. Navigate to the project directory.
3. Run `npm install`.
4. Create a `.env.local` file in the project root.
5. Add `VITE_WEATHER_API_KEY=your_api_key`.
6. Run `npm run dev`.
7. Open `http://localhost:5173`.

## Screenshots

### Toronto Weather

Default dashboard displaying current weather information for Toronto.

![Toronto Weather](screenshots/toronto.png)

### London Weather

Weather information retrieved through the city search feature.

![London Weather](screenshots/london.png)

### New York Weather

Weather dashboard displaying current conditions in New York.

![New York Weather](screenshots/new-york.png)

### Error Handling

Error message displayed when an invalid city is entered.

![Error Handling](screenshots/error.png)

### Postman API Testing

Successful API request returning a 200 OK response.

![Postman](screenshots/postman.png)

### Vercel Deployment

Successful production deployment of the React application.

![Deployment](screenshots/deployment.png)

## Live Application

Vercel URL: https://101394035-comp3123-labtest2.vercel.app

## GitHub Repository

https://github.com/nicolediamantino/101394035_comp3123_labtest2

## Notes

- Weather information is retrieved from OpenWeatherMap.
- An API key is required to run the application locally.
- Temperatures are displayed in Celsius and wind speed in kilometres per hour.
- The local environment file is excluded from version control. Frontend environment variables remain visible in the compiled application.
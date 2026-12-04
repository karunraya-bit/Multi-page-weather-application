
function About() {

  return (

    <section className="content-card">

      <h1>About WeatherNow</h1>

      <p>
        WeatherNow is a responsive weather application
        developed using React. It allows users to view
        current weather information for different cities
        around the world.
      </p>

      <p>
        Users can select a city, check its temperature,
        humidity and weather conditions, and change
        the temperature measurement between Celsius
        and Fahrenheit.
      </p>

      <h2>Technologies Used</h2>

      <div className="info-grid">

        <div>
          <h3>React</h3>
          <p>
            Used to create the application's user interface.
          </p>
        </div>

        <div>
          <h3>React Router</h3>
          <p>
            Used for navigation between application pages.
          </p>
        </div>

        <div>
          <h3>Axios</h3>
          <p>
            Used to retrieve weather information from the API.
          </p>
        </div>

        <div>
          <h3>OpenWeather API</h3>
          <p>
            Provides current weather information.
          </p>
        </div>

        <div>
          <h3>Local Storage</h3>
          <p>
            Saves the selected temperature preference.
          </p>
        </div>

        <div>
          <h3>Vite and CSS</h3>
          <p>
            Used for project development and responsive styling.
          </p>
        </div>

      </div>

    </section>

  );

}

export default About;

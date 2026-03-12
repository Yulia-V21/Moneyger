import Menu from "../src/components/Menu/Menu";
import Header from "../src/components/Header/Header";
import Cards from "./components/Cards/Cards";
import "./App.css";

function App() {
  return (
    <div className="App">
      <div className="app_menu">
        <Menu />
      </div>
      <div className="app_header">
        <div>

        <Header />
        </div>
        <div className="app_header_bottom">
          <Cards />
        </div>
      </div>
    </div>
  );
}

export default App;

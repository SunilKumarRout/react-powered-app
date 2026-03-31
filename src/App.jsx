import Header from "./components/Header";
import CurrentYear from "./components/CurrentYear";
import Greeting from "./components/Greeting";
import ReactSitesAnswer from "./components/ReactSitesAnswer";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <ReactSitesAnswer />
        <Greeting />
        <CurrentYear />
      </main>
    </div>
  );
}

export default App;

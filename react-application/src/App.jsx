import "./App.css";

import TitleComponent from "./components/TitleComponent";
import ImageComponent from "./components/ImageComponent";

function App() {
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-around", gap: "2rem" }}>
        <TitleComponent content="Kitten" />
        <TitleComponent content="Doggo" />
        <TitleComponent content="Bear" />
      </div>

      <div style={{ display: "flex", justifyContent: "space-around", gap: "2rem" }}>
        <ImageComponent src="https://placecats.com/300/300" alt="Kitten" />
        <ImageComponent src="https://placedog.net/300x300" alt="Doggo" />
        <ImageComponent src="https://placebear.com/300/300" alt="Bear" />
      </div>
    </>
  );
}

export default App;

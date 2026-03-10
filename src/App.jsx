import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("purple");
  const randomColor = () => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  return (
    <div
      style={{
        backgroundColor: color,
        height: "100vh",
      }}
    >
      <div className="d-flex justify-content-center">
        <div
          style={{ height: "70px" }}
          className="text-center m-3 bg-dark rounded p-3 d-flex align-items-center"
        >
          <div className="d-flex gap-3 align-items-center justify-content-center">
            <div
              className="btn rounded-circle"
              onClick={() => setColor("red")}
              style={{ width: "50px", height: "50px", backgroundColor: "red" }}
            ></div>

            <div
              className="btn rounded-circle"
              onClick={() => setColor("green")}
              style={{
                width: "50px",
                height: "50px",
                backgroundColor: "green",
              }}
            ></div>

            <div
              className="btn rounded-circle"
              onClick={() => setColor("blue")}
              style={{ width: "50px", height: "50px", backgroundColor: "blue" }}
            ></div>

            <div
              className="btn rounded-circle"
              onClick={() => setColor("yellow")}
              style={{
                width: "50px",
                height: "50px",
                backgroundColor: "yellow",
              }}
            ></div>
          </div>
        </div>
      </div>

      <div
        style={{ fontSize: "80px" }}
        className="h-75 d-flex align-items-center justify-content-center text-center text-white"
      >
        {color}
      </div>

      <div className="d-flex justify-content-center pb-4">
        <div
          className="btn rounded-circle bg-dark d-flex align-items-center justify-content-center"
          onClick={() => setColor(randomColor())}
          style={{ width: "50px", height: "50px" }}
        >
          <img
            src="https://img.icons8.com/ios-filled/50/ffffff/restart.png"
            alt="reset"
            style={{ width: "24px", height: "24px" }}
          />
        </div>
      </div>
    </div>
  );
}

export default App;

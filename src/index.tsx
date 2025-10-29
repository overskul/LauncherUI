import "./styles/index.scss";
import _tag from "html-tag-js";
window.tag = _tag;

function App() {
  return (
    <div className="container">
      <h1 className="title">Simple Setup</h1>
      <p className="description">A Simple Setup</p>
      <button className="btn" onclick={() => alert("Button clicked!")}>
        Click Me
      </button>
    </div>
  );
}

const $app = document.getElementById("app");
if ($app) $app.appendChild(App());
import Header from "./Components/Header.jsx"
import CoreConcepts from "./Components/CoreConcepts.jsx"
import { CORE_CONCEPTS } from "./data.js";
import TabButton from "./Components/TabButton.jsx";
import { EXAMPLES } from "./dataDinamic.js";
import { useState } from "react";

function App() {
  const [data, setData] = useState();

  function clickHandler(eventClick) {
    setData(eventClick);
   
  }

  let tabContent = <p>Please select a topic!</p>;

  if (data) {
    tabContent =
     <div id="tab-content">
        <h3>{EXAMPLES[data].title}</h3>
          <p>{EXAMPLES[data].description}</p>
          <pre>
            <code>
              {EXAMPLES[data].code}
            </code>
        </pre>
      </div>
  }

  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
        <h2>Core concepts</h2>
        <ul>
          {CORE_CONCEPTS.map((element) => {
            return <CoreConcepts {...element}/>
          })}
        </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButton 
            isSelected={data === "components"} 
            onSelect={() => clickHandler("components")}
            >Components</TabButton>
            <TabButton 
            isSelected={data === "jsx"}
            onSelect={() => clickHandler("jsx")}
            >JSX</TabButton>
            <TabButton
            isSelected={data === "props"}
            onSelect={() => clickHandler("props")}
            >Props</TabButton>
            <TabButton
            isSelected={data === "state"}
            onSelect={() => clickHandler("state")}
            >State</TabButton>
          </menu>
          {tabContent}
        </section>
      </main>
    </div>
  );
}

export default App;

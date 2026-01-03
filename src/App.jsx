import { useState } from "react";
import Navbar from "./Components/Navbar";
import Newsboard from "./Components/Newsboard";

const App = () => {
  const [category, setCategory] = useState("general");
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState("dark");

  return (
    <div data-bs-theme={theme}>
      <Navbar
        category={category}
        setCategory={setCategory}
        setSearch={setSearch}
        theme={theme}
        setTheme={setTheme}
      />
      <Newsboard category={category} search={search} />
    </div>
  );
};

export default App;

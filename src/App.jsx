import AppFooter from "./components/AppFooter";
import AppHeader from "./components/AppHeader";
import AppMain from "./components/AppMain";

import comics from "./data/comics";
import { navbarLinks } from "./data/links";

function App() {
  return (
    <>
      <AppHeader navbarLinks={navbarLinks} />
      <AppMain comics={comics} />
      <AppFooter navbarLinks={navbarLinks} />
    </>
  );
}

export default App;

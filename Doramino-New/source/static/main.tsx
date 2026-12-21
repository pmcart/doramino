// Browser entry for the static build that is deployed to GitHub Pages.
// The HTML is prerendered by scripts/build-static.mjs, so this hydrates it.
import { hydrateRoot } from "react-dom/client";
import Page from "../app/page";
import "../app/globals.css";

hydrateRoot(document.getElementById("root")!, <Page />);

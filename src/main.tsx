import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { BankOfTheWestPage } from "@/pages/bank-of-the-west";
import "@/styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BankOfTheWestPage />
  </StrictMode>,
);

import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.scss"
import { periods } from "./mocks/periods-data"
import { HistoryDateBlock } from "./widgets"

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<HistoryDateBlock periods={periods} />
	</StrictMode>
)

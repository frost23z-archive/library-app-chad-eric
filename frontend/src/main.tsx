import { Auth0Provider } from "@auth0/auth0-react"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider } from "react-router/dom"
import router from "./router"

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<Auth0Provider
			domain="frost23z.us.auth0.com"
			clientId="9J0iYEHPDyLPNSr4Yu30JxyDCVO6TmRr"
			authorizationParams={{
				redirect_uri: window.location.origin
			}}
		>
			<RouterProvider router={router} />
		</Auth0Provider>
	</StrictMode>
)

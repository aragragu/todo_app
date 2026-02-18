import "./globals.css";
import { Toaster } from "react-hot-toast";

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
	return (
		<html lang="en">
			<body>
				<Toaster position="top-left"/>
				{children}
			</body>
		</html>
	);
}

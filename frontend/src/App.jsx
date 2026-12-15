/** @format */

import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import NoteDetailPage from "./pages/NoteDetailPage";

const App = () => {
	return (
		<div
			data-theme="forest"
			className="relative min-h-screen w-full"
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 z-0 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]"
			/>

			<div className="relative z-10">
				<Routes>
					<Route
						path="/"
						element={<HomePage />}
					/>
					<Route
						path="/create"
						element={<CreatePage />}
					/>
					<Route
						path="/note/:id"
						element={<NoteDetailPage />}
					/>
				</Routes>
			</div>
		</div>
	);
};

export default App;

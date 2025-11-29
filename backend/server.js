import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.js";
import postRoutes from "./routes/posts.js";
import userRoutes from "./routes/users.js";

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/posts", postRoutes);
app.use("/users", userRoutes);

// Serve backend port discovery endpoint
let currentPort = 5000;
app.get("/backend_port.json", (req, res) => {
  res.json({ port: currentPort });
});

import getPort from "get-port";
import fs from "fs";
import path from "path";

const DESIRED_PORT = parseInt(process.env.PORT, 10) || 5000;

async function startServer() {
	let port = DESIRED_PORT;
	try {
		const server = app.listen(port, () => {
			currentPort = port;
			console.log(`Server running on ${port}`);
			try {
				const outPath = path.resolve("..", "frontend", "backend_port.json");
				fs.writeFileSync(outPath, JSON.stringify({ port }));
			} catch (e) {
				console.warn("Could not write backend port file:", e.message);
			}
		});

		server.on("error", async (err) => {
			if (err && err.code === "EADDRINUSE") {
				console.warn(`Port ${port} is in use. Attempting to find a free port...`);
				const freePort = await getPort({ port });
				console.log(`Found free port ${freePort}. Restarting server on that port.`);
				server.close(() => {
					const server2 = app.listen(freePort, () => {
						currentPort = freePort;
						console.log(`Server running on ${freePort}`);
						try {
							const outPath = path.resolve("..", "frontend", "backend_port.json");
							fs.writeFileSync(outPath, JSON.stringify({ port: freePort }));
						} catch (e) {
							console.warn("Could not write backend port file:", e.message);
						}
					});
					server2.on("error", (err2) => {
						console.error(err2);
						process.exit(1);
					});
				});
			} else {
				console.error(err);
				process.exit(1);
			}
		});
	} catch (e) {
		console.error(e);
		process.exit(1);
	}
}

startServer();

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Lokalni razvoj: /api/ice (na Vercelu je to funkcija u api/ice.js) ovde je samo brojač u memoriji.
function devIceCounter() {
  let count = 0;
  const seen = new Set();
  return {
    name: "dev-ice-counter",
    configureServer(server) {
      server.middlewares.use("/api/ice", (req, res) => {
        const send = () => { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify({ count })); };
        if (req.method !== "POST") return send();
        let body = "";
        req.on("data", (c) => (body += c));
        req.on("end", () => {
          try {
            const { id } = JSON.parse(body);
            if (!seen.has(id) && count < 50000) { seen.add(id); count++; }
          } catch {}
          send();
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), devIceCounter()],
  base: "/",
});

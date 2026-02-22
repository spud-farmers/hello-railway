const port = Number(process.env.PORT) || 3000;

const server = Bun.serve({
  port,
  fetch() {
    return new Response("Hello from Railway! 🌱");
  },
});

console.log(`Listening on port ${server.port}`);

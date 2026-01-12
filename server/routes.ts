export const routes = {
  "/": () => {
    return new Response(Bun.file("./canvas/index.html"), {
      headers: { "Content-Type": "text/html" },
    });
  },
};

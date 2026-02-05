export const customPokeAPI = async (request) => {
  const contentType = request.headers.get("Content-Type");
  console.log(request);
  console.log("body => ", await request.text());
  console.log("method => ", request.method);
  console.log("content-type => ", contentType);

  return new Response("Hello world", {
    headers: {
      "Content-Type": contentType,
    },
  });
};

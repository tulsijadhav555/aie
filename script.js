// console.log("test");

// const arrItems = [];
// const newItem = "Tulsi";

// function addItem(item) {
//   arrItems.push(item);
//   return arrItems;
// }

// addItem(newItem);

const { getJson } = require("serpapi");

getJson(
  {
    engine: "google_lens",
    url: "https://m.media-amazon.com/images/M/MV5BYzU5NjA3Y2YtY2UwZi00ZDMwLWE5NjAtOTljNTA4NTI4ZjYyXkEyXkFqcGc@._V1_.jpg",
    api_key: "32ea25a187a03d8e4e03710176006f925cb8f6273bd82d2346ad65193532b23a",
  },
  (json) => {
    console.log(json["visual_matches"]);
  },
);

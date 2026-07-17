// const { getJson } = require("serpapi");

// getJson(
//   {
//     engine: "google",
//     q: "google trends api",
//     location: "India",
//     google_domain: "google.co.in",
//     hl: "en",
//     gl: "in",
//     api_key: "32ea25a187a03d8e4e03710176006f925cb8f6273bd82d2346ad65193532b23a",
//   },
//   (json) => {
//     console.log(json);
//   },
// );

const { getJson } = require("serpapi");

getJson(
  {
    engine: "google_trends",
    q: "coffee,milk,bread,pasta,steak",
    data_type: "GEO_MAP",
    api_key: "32ea25a187a03d8e4e03710176006f925cb8f6273bd82d2346ad65193532b23a",
  },
  (json) => {
    console.log(json["compared_breakdown_by_region"]);
  },

  //   {
  //     engine: "google_trends",
  //     q: "coffee",
  //     data_type: "GEO_MAP_0",
  //     api_key: "32ea25a187a03d8e4e03710176006f925cb8f6273bd82d2346ad65193532b23a",
  //   },
  //   (json) => {
  //     console.log(json["interest_by_region"]);
  //   },
);

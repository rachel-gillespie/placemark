export const seedData = {
  users: {
    _model: "User",
    homer: {
      firstName: "Homer",
      lastName: "Simpson",
      email: "homer@simpson.com",
      password: "secret",
    },
    marge: {
      firstName: "Marge",
      lastName: "Simpson",
      email: "marge@simpson.com",
      password: "secret",
    },
    bart: {
      firstName: "Bart",
      lastName: "Simpson",
      email: "bart@simpson.com",
      password: "secret",
    },
  },
  categories: {
    _model: "Category",
    estuary: {
      title: "Estuary",
    },
  },
  placemarks: {
    _model: "Placemark",
    saltee: {
      name: "Saltee Islands",
      desc: "Seabird colonies, best in summer.",
      lat: 52.12,
      lng: -6.6,
      categoryid: "->categories.estuary",
      userid: "->users.homer",
    },
  },
  birds: {
    _model: "Bird",
    curlew: {
      name: "Curlew",
      colour: "Streaked brown",
      family: "Scolopacidae",
      placemarkid: "->placemarks.saltee",
    },
  },
};

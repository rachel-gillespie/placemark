export const seedData = {
  users: {
    _model: "User",
    homer: {
      firstName: "Homer",
      lastName: "Simpson",
      email: "homer@simpson.com",
      password: "secret",
      role: "admin",
    },
    marge: {
      firstName: "Marge",
      lastName: "Simpson",
      email: "marge@simpson.com",
      password: "secret",
      role: "user",
    },
    bart: {
      firstName: "Bart",
      lastName: "Simpson",
      email: "bart@simpson.com",
      password: "secret",
      role: "user",
    },
  },

  categories: {
    _model: "Category",
    estuary: {
      title: "Estuary",
    },
    island: {
      title: "Island",
    },
    seaCliffs: {
      title: "Sea Cliffs",
    },
    wetland: {
      title: "Wetland",
    },
  },

  placemarks: {
    _model: "Placemark",
    tramore: {
      name: "Tramore Back Strand",
      desc: "Tidal mudflats with waders and wildfowl, best in autumn and winter.",
      lat: 52.17,
      lng: -7.14,
      categoryid: "->categories.estuary",
      userid: "->users.homer",
    },
    saltee: {
      name: "Great Saltee Island",
      desc: "Seabird colonies including gannets, best from May to July.",
      lat: 52.12,
      lng: -6.6,
      categoryid: "->categories.island",
      userid: "->users.marge",
    },
    moher: {
      name: "Cliffs of Moher",
      desc: "Sea cliffs with nesting puffins, razorbills and guillemots, best from April to July.",
      lat: 52.97,
      lng: -9.43,
      categoryid: "->categories.seaCliffs",
      userid: "->users.bart",
    },
    wexfordSlobs: {
      name: "Wexford Wildfowl Reserve",
      desc: "Reclaimed wetland on the North Slob, famous for winter geese.",
      lat: 52.37,
      lng: -6.43,
      categoryid: "->categories.wetland",
      userid: "->users.homer",
    },
  },

  birds: {
    _model: "Bird",
    curlew: {
      name: "Curlew",
      colour: "Streaked brown",
      family: "Scolopacidae",
      placemarkid: "->placemarks.tramore",
    },
    gannet: {
      name: "Northern Gannet",
      colour: "White with black wingtips",
      family: "Sulidae",
      placemarkid: "->placemarks.saltee",
    },
    puffin: {
      name: "Atlantic Puffin",
      colour: "Black and white with an orange bill",
      family: "Alcidae",
      placemarkid: "->placemarks.moher",
    },
    whitefront: {
      name: "Greenland White-fronted Goose",
      colour: "Grey-brown with a white face patch",
      family: "Anatidae",
      placemarkid: "->placemarks.wexfordSlobs",
    },
  },
};

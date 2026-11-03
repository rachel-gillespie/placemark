# PlaceMark 0.1.0

## The concept
A directory of birdwatching locations in Ireland, where each placemark is a site worth visiting, with the practical details a birder needs.

## Who it’s for
- Hobby birders who want good spots without trawling forums and Facebook groups
- Beginners who don’t know where to start locally
- Visitors and holidaymakers looking for somewhere easy and rewarding
- Local clubs or groups who want a shared list of sites
- Local clubs or groups who want a shared list of sites

## Features
- User accounts with sign up and log in
- Add, view and list birdwatching locations
- Add and list birds (name, colour, family)
- Switchable data stores: in-memory, JSON and MongoDB
- Joi validation and Mocha model tests

## Tech Stack
| Category | Technologies |
|---|---|
| Frontend | Handlebars, Bulma, HTML5, CSS3 |
| Backend | Node.js, Hapi.js, Joi |
| Database | MongoDB (Mongoose), JSON and in-memory stores |
| Testing | Mocha, Chai |
| Tools | Git, GitHub, VS Code, ESLint, Prettier |

## Setup Instructions

### Prerequisites
- Node.js installed
- A MongoDB database (local or Atlas) if using the Mongo store
- A browser

### Installation
1. Clone the repository:
```bash
git clone https://github.com/rachel-gillespie/placemark
cd placemark
```

2. Install dependencies:
```bash
npm install
```

3. Copy `.env_example` to `.env` and fill in your values (for example, your Mongo connection string).

## How to Run
Start the app:
```bash
npm run dev
```
Then visit `http://localhost:3000` in your browser. Run the tests with:
```bash
npm run test
```

## Reflection

### Architecture Choices
- Separate store implementations (mem, JSON, Mongo) behind a single `db.js`, so the data layer can be swapped without changing controllers.
- Joi schemas kept in one file to validate form input consistently.

### Trade-offs
- Prioritised a solid data model and tests before building the API.

### Limitations
- REST API, Swagger documentation and JWT authentication are not yet implemented.

## Reference List
- [Class labs repository - starter project](https://github.com/rbirney/setu-sw-eng-2026-web-app-dev-labs)
- [Node.js](https://nodejs.org/en/)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)
- [AirBnB Style](https://github.com/airbnb/javascript)
- [Handlebars](https://handlebarsjs.com/guide/)
- [uuid](https://github.com/uuidjs/uuid#readme)
- [Bulma](https://bulma.io/)
- [hapi](https://hapi.dev/)
- [dotenv](https://github.com/motdotla/dotenv#readme)
- [Joi](https://github.com/sideway/joi)
- [lowdb](https://github.com/typicode/lowdb)
- [Mocha](https://mochajs.org/)
- [Chai](https://www.chaijs.com/)
- [MongoDB](https://www.mongodb.com/download-center/community)
- [Mongoose](http://mongoosejs.com/)
- [Boom](https://hapi.dev/module/boom)
- [Postman](https://www.postman.com/)
- [HTTP Error Codes - 404](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/404)
- [HTTP Error Codes - 503](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/503)
- [Open API](https://www.openapis.org/)
- [Swagger](https://swagger.io/)
- [Inert](https://hapi.dev/module/inert)
- [Hapi Auth using JWT](https://github.com/dwyl/hapi-auth-jwt2)
- [JSON Web Token](https://github.com/auth0/node-jsonwebtoken)
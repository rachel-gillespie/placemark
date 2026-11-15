# PlaceMark 1.0

## The concept

A directory of birdwatching locations in Ireland, where each placemark is a site worth visiting, with the practical details a birder needs.

## Who it’s for

- Hobby birders who want good spots without trawling forums and Facebook groups
- Beginners who don’t know where to start locally
- Visitors and holidaymakers looking for somewhere easy and rewarding
- Local clubs or groups who want a shared list of sites

## Features

- User accounts with sign up and log in
- Add, view and list birdwatching placemarks
- Add and list birds (name, colour, family)
- REST API for users, placemarks and birds, with Mocha API tests
- Swagger (OpenAPI) documentation for the API
- JWT-secured API endpoints
- Switchable data stores: in-memory, JSON and MongoDB
- Joi validation and Mocha model tests
- Cookie-based web authentication with login, logout and registration
- Account settings for updating user details and passwords
- Self-service account deletion, including associated placemarks and birds
- Create, edit, view and delete personal placemarks
- Group placemarks by category
- Add and remove birds from placemarks
- Placemark image uploads using Cloudinary
- Administrator dashboard with user and content analytics
- Administrator-only user and category management
- Validation error handling for web forms and API requests

## Tech Stack

| Category | Technologies                                                     |
| -------- | ---------------------------------------------------------------- |
| Frontend | Handlebars, Bulma, HTML5, CSS3                                   |
| Backend  | Node.js, Hapi.js, Joi, Boom, Inert                               |
| API      | REST, hapi-swagger (OpenAPI), JWT (hapi-auth-jwt2, jsonwebtoken) |
| Database | MongoDB (Mongoose), JSON and in-memory stores                    |
| Testing  | Mocha, Chai                                                      |
| Tools    | Git, GitHub, VS Code, ESLint, Prettier, Postman                  |

## Live Deployment

The application is deployed on Render:

- Application: `https://rachel-gillespie-placemark.onrender.com`
- API documentation: `https://rachel-gillespie-placemark.onrender.com/documentation`

The deployed application uses MongoDB for persistence.

The application requires the following Render environment variables:

- `db`
- `cookie_name`
- `cookie_password`
- `cloudinary_name`
- `cloudinary_key`
- `cloudinary_secret`

## Setup Instructions

### Prerequisites

- Node.js 20, 21, 22 or 23 (`>=20 <24`)
- MongoDB running locally or a MongoDB Atlas connection
- A browser
- Git

The current server starts with the MongoDB data store. JSON and in-memory stores are also implemented for development and testing.

### Installation

1. Clone the repository:

```bash
git clone https://github.com/rachel-gillespie/placemark
cd placemark
```

2. Install dependencies:

```bash
npm install --force
```

3. Create a .env file in the project root. Add your MongoDB connection and authentication settings:

```env
db=mongodb://localhost:27017/placemark
cookie_name=placemark
cookie_password=replace-with-a-random-string-of-at-least-32-characters
cloudinary_name=your-cloudinary-cloud-name
cloudinary_key=your-cloudinary-api-key
cloudinary_secret=your-cloudinary-api-secret
dotenv_config_quiet=true
```

## How to Run

Start the application in development mode:

```bash
npm run dev
```

Alternatively, start it without file watching:

```bash
npm start
```

Then visit:

- Web application: (http://localhost:3000)
- API documentation: (http://localhost:3000/documentation)

Running Tests:

Run the complete test suite:

```bash
npm test
```

Run model tests only:

```bash
npm run testmodels
```

Run API tests only:

```bash
npm run testapi
```

The API tests expect the application to be running at http://localhost:3000 and require a working MongoDB connection.

## Example API Workflow

Create a user:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Maggie","lastName":"Simpson","email":"maggie@example.com","password":"secret"}'
```

Authenticate and copy the returned token:

```bash
curl -X POST http://localhost:3000/api/users/authenticate \
  -H "Content-Type: application/json" \
  -d '{"email":"maggie@example.com","password":"secret"}'
```

Use the token to access protected endpoints:

```bash
curl http://localhost:3000/api/placemarks \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Web Application

After logging in, users can:

- View their dashboard
- Add placemarks with a name, description, coordinates and category
- Edit and delete their placemarks
- Upload PNG or JPEG images
- Add and remove birds from placemarks
- Update account details or password
- Delete their account

Administrators additionally receive dashboard analytics and can delete users and manage categories.

## Authentication

The web application uses an authenticated session cookie. API clients authenticate with
`POST /api/users/authenticate` and send the returned JWT in the `Authorization` header.
Administrator-only API routes require a JWT belonging to an administrator account.

## API

| Method | Endpoint                     | Purpose                                  | Auth        |
| ------ | ---------------------------- | ---------------------------------------- | ----------- |
| POST   | `/api/users`                 | Create a user                            | None        |
| POST   | `/api/users/authenticate`    | Authenticate a user and receive a JWT    | None        |
| GET    | `/api/users`                 | List all users                           | Admin       |
| GET    | `/api/users/{id}`            | View a specific user                     | Admin       |
| DELETE | `/api/users/{id}`            | Delete a user                            | Admin       |
| DELETE | `/api/users`                 | Delete all users                         | Admin       |
| GET    | `/api/categories`            | List categories                          | JWT         |
| POST   | `/api/categories`            | Create a category                        | Admin       |
| DELETE | `/api/categories/{id}`       | Delete a category                        | Admin       |
| GET    | `/api/placemarks`            | List all placemarks                      | JWT         |
| GET    | `/api/placemarks/{id}`       | View a placemark                         | JWT         |
| POST   | `/api/placemarks`            | Create a placemark                       | JWT         |
| GET    | `/api/placemarks/user`       | List the authenticated user’s placemarks | JWT         |
| DELETE | `/api/placemarks/{id}`       | Delete a placemark                       | Owner/Admin |
| DELETE | `/api/placemarks`            | Delete all placemarks                    | Admin       |
| GET    | `/api/birds`                 | List all birds                           | JWT         |
| GET    | `/api/birds/{id}`            | View a bird                              | JWT         |
| POST   | `/api/placemarks/{id}/birds` | Create a bird for a placemark            | JWT         |
| DELETE | `/api/birds/{id}`            | Delete a bird                            | JWT         |
| DELETE | `/api/birds`                 | Delete all birds                         | JWT         |

Note: The implementation currently permits any authenticated JWT user to delete birds and all birds; these endpoints are not restricted to admins.

### Authentication example

```bash
curl -X POST https://rachel-gillespie-placemark.onrender.com/api/users/authenticate \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"secret"}'
```

### Authenticated request example

```bash
curl https://rachel-gillespie-placemark.onrender.com/api/placemarks \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Reflection

### Architecture Choices

- Separate memory, JSON and MongoDB store implementations provide a consistent data-layer interface.
- Joi schemas validate API input and contribute to the generated Swagger documentation.
- The web application uses cookie authentication, while the API uses JWT authentication.
- Hapi provides the server, routing, authentication, validation and static-file support.

### Trade-offs

- MongoDB is the default store used by the running application because it supports persistent data.
- The JSON and in-memory stores make the data layer easier to test and extend, but are not currently selected by the main server startup.
- API tests run against a live local server, which makes them closer to real usage but requires MongoDB and an available port.

### Limitations

- The application currently starts with the MongoDB store; the JSON and in-memory stores are available for development and testing but are not selected through an environment variable.
- Passwords are currently stored and compared by the application without a dedicated password-hashing workflow.
- Image uploads require valid Cloudinary credentials.
- API tests require a running application, MongoDB connection and available port.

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
- [hapi-swagger](https://github.com/hapi-swagger/hapi-swagger)
- [Inert](https://hapi.dev/module/inert)
- [Hapi Auth using JWT](https://github.com/dwyl/hapi-auth-jwt2)
- [JSON Web Token](https://github.com/auth0/node-jsonwebtoken)
- [JSON Web Token (JWT) Debugger](https://jwt.io/)
- [Curl](https://curl.se/)
- [Mongoose Seeder Utility](https://github.com/ermaxnet/mais-mongoose-seeder)
- [Cloudinary](https://cloudinary.com/)
- [Mongodb Cloud Atlas](https://www.mongodb.com/cloud/atlas)
- [Render](https://render.com/)

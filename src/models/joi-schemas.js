import Joi from "joi";

export const IdSpec = Joi.alternatives().try(Joi.string(), Joi.object()).description("a valid ID");

export const UserCredentialsSpec = Joi.object()
  .keys({
    email: Joi.string().trim().lowercase().email().required(),
    password: Joi.string().required(),
  })
  .label("UserCredentials");

export const UserSpec = UserCredentialsSpec.keys({
  firstName: Joi.string().trim().min(1).required(),
  lastName: Joi.string().trim().min(1).required(),
}).label("UserDetails");

export const PublicUserSpec = Joi.object()
  .keys({
    firstName: Joi.string().required(),
    lastName: Joi.string().required(),
    email: Joi.string().email().required(),
    role: Joi.string().valid("user", "admin").required(),
    _id: IdSpec.required(),
    __v: Joi.number(),
  })
  .label("PublicUser");

export const PublicUserArray = Joi.array().items(PublicUserSpec).label("PublicUserArray");

export const UserSettingsSpec = Joi.object()
  .keys({
    firstName: Joi.string().trim().min(1).required(),
    lastName: Joi.string().trim().min(1).required(),
    email: Joi.string().trim().lowercase().email().required(),
    password: Joi.string().allow("").optional(),
  })
  .label("UserSettings");

export const JwtAuth = Joi.object()
  .keys({
    success: Joi.boolean().required(),
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    role: Joi.string().valid("user", "admin").required(),
    _id: IdSpec.required(),
    token: Joi.string().required(),
  })
  .label("JwtAuth");

export const BirdSpec = Joi.object()
  .keys({
    name: Joi.string().required().example("Brent Goose"),
    colour: Joi.string().optional().example("Dark grey-brown with white neck patch"),
    family: Joi.string().optional().example("Anatidae"),
    placemarkid: IdSpec,
  })
  .label("Bird");

export const BirdSpecPlus = BirdSpec.keys({
  _id: IdSpec,
  __v: Joi.number(),
}).label("BirdPlus");

export const BirdArraySpec = Joi.array().items(BirdSpecPlus).label("BirdArray");

export const CategorySpec = Joi.object()
  .keys({
    title: Joi.string().required().example("Estuary"),
  })
  .label("Category");

export const CategorySpecPlus = CategorySpec.keys({
  _id: IdSpec,
  __v: Joi.number(),
}).label("CategoryPlus");

export const CategoryArraySpec = Joi.array().items(CategorySpecPlus).label("CategoryArray");

export const PlacemarkSpec = Joi.object()
  .keys({
    name: Joi.string().required().example("Tramore Back Strand"),
    desc: Joi.string().optional().example("Tidal flats good for waders at low tide."),
    lat: Joi.number().required().example(53.57),
    lng: Joi.number().required().example(-7.98),
    img: Joi.string().uri().allow("").optional(),
    userid: IdSpec,
    categoryid: IdSpec,
    birds: BirdArraySpec,
  })
  .label("Placemark");

export const PlacemarkSpecPlus = PlacemarkSpec.keys({
  _id: IdSpec,
  __v: Joi.number(),
}).label("PlacemarkPlus");

export const PlacemarkArraySpec = Joi.array().items(PlacemarkSpecPlus).label("PlacemarkArray");

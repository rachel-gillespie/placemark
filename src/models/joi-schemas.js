import Joi from "joi";

export const UserSpec = {
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().required(),
};

export const UserCredentialsSpec = {
  email: Joi.string().email().required(),
  password: Joi.string().required(),
};

export const BirdSpec = {
  name: Joi.string().required(),
  colour: Joi.string().optional(),
  family: Joi.string().optional(),
};

export const LocationSpec = {
  name: Joi.string().required(),
  desc: Joi.string().optional(),
  lat: Joi.number().allow("").required(),
  lng: Joi.number().allow("").required(),

};

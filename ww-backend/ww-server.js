const express   = require('express');
const cors      = require('cors');
const app       = express();
const path      = require('path');

const mongoose  = require('mongoose');

const PORT          = 8080;

//Enable CORS for frontend requests
app.use(cors());

// database shit will go here

/*************************************************/
/********* Defining (CRUD) API routes ************/
/*************************************************/
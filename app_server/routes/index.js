var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Reetu 23EG107E64' });
});
const ctrlLocations = require('../models/controllers/location');
const ctrlAbout = require('../models/controllers/others');
router.get('/home', ctrlLocations.homelist);
router.get('/location',ctrlLocations.locationInfo);
router.get('/location/review/new', ctrlLocations.addReview);
router.get('/others', ctrlAbout.about);
module.exports = router;

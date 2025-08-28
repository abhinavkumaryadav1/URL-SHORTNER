const express = require("express")
const {handelGenerateNewShortURL} = require("../controller/url")
const router = express.Router()

router.post('/',handelGenerateNewShortURL)

module.exports = router;
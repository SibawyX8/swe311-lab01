// SPDX-License-Identifier: Apache-2.0

const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("SWE311 Lab 1 License Audit Project");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
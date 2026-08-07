const bcrypt = require("bcryptjs");

const hash = "$2b$10$q4tNNddeC1UtR2AKZRD7eeFQncduKVVqb0syrDQW2HD/6uX3X..qy";

(async () => {
    console.log(await bcrypt.compare("asishhoonbe", hash));
})();
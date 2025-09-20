// import app from "./app";

import app from "./src/app.ts";

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));

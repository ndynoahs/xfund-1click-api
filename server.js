// const express = require("express");
// const axios = require("axios");
// const cors = require("cors");

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/api", async (req, res) => {
//   try {
//     const url =
//       "https://xfund.stlassetmgt.com:10443/api/v1" +
//       req.originalUrl.replace("/api", "");

//     const response = await axios({
//       method: req.method,
//       url,
//       data: req.body,
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });

//     res.status(response.status).json(response.data);
//   } catch (error) {
//     console.log(error?.response?.data || error.message);

//     res.status(500).json({
//       success: false,
//       error: error?.response?.data || error.message,
//     });
//   }
// });

// app.listen(3000, () => {
//   console.log("Proxy server running");
// });

// const express = require("express");
// const axios = require("axios");
// const cors = require("cors");

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.use("/api", async (req, res) => {
//   try {
//     const url =
//       "https://xfund.stlassetmgt.com:10443/api/v1" +
//       req.originalUrl.replace("/api", "");

//     const response = await axios({
//       method: req.method,
//       url,
//       data: req.body,
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });

//     res.status(response.status).json(response.data);
//   } catch (error) {
//     console.log(error?.response?.data || error.message);

//     res.status(500).json({
//       success: false,
//       error: error?.response?.data || error.message,
//     });
//   }
// });

// const PORT = process.env.PORT || 3000;

// app.listen(PORT, () => {
//   console.log(`Proxy server running on port ${PORT}`);
// });

// const express = require("express");
// const axios = require("axios");
// const cors = require("cors");

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.get("/", (req, res) => {
//   res.json({
//     success: true,
//     message: "Render proxy running",
//   });
// });

// app.use("/api", async (req, res) => {
//   try {
//     const url =
//       "https://xfund.stlassetmgt.com:10443/api/v1" +
//       req.originalUrl.replace("/api", "");

//     console.log("Forwarding to:", url);

//     const response = await axios({
//       method: req.method,
//       url,
//       data: req.body,
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });

//     res.status(response.status).json(response.data);
//   } catch (error) {
//     console.log("Proxy Error:", error?.response?.data || error.message);

//     res.status(500).json({
//       success: false,
//       error: error?.response?.data || error.message,
//     });
//   }
// });

// const PORT = process.env.PORT || 3000;

// app.listen(PORT, () => {
//   console.log(`Proxy server running on port ${PORT}`);
// });

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

const https = require("https");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Render proxy running",
  });
});

app.all(/^\/api\/.*/, async (req, res) => {
  try {
    const endpoint = req.path.replace("/api", "");

    const url = "https://xfund.stlassetmgt.com:10443/api/v1" + endpoint;

    console.log("Forwarding to:", url);

    const response = await axios({
      method: req.method,
      url,
      data: req.body,
      headers: {
        "Content-Type": "application/json",
      },
      httpsAgent: new https.Agent({
        rejectUnauthorized: false,
      }),
    });

    res.status(response.status).json(response.data);
  } catch (error) {
    console.log("Proxy Error:", error?.response?.data || error.message);

    res.status(error?.response?.status || 500).json({
      success: false,
      error: error?.response?.data || error.message,
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});

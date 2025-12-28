import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import userRoutes from "./routes/userRoutes.js";
import ownerRoutes from "./routes/ownerRoutes.js";


//Initialize Express App
const app = express()

//Connect to Database
await connectDB();

//Middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) =>res.send("Server is running"))   //remove if it doesnt work
app.use('/api/user', userRoutes)
app.use('/api/owner', ownerRoutes)


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))   //these also 



//  ✅ Add logging middleware to see all requests     //use
// app.use((req, res, next) => {
//   console.log(`📨 ${req.method} ${req.url}`);
//   next();
// });

// app.get('/', (req, res) => {
//   console.log("✅ Root route hit");
//   res.send("Server is running");
// });

// ✅ Add test route
// app.get('/test', (req, res) => {
//   console.log("✅ Test route hit");
//   res.json({ success: true, message: "Test works!" });
// });

// app.use('/api/user', userRoutes);

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));

export default app;
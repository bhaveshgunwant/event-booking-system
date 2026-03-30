import "dotenv/config";
import app from "./src/app.js";
import pool from "./src/db/db.js";

const port = process.env.PORT;


// const testDB = async () => {
//   try {
//     const [rows] = await pool.query("SELECT * FROM users");
//     console.log("DB Connected");
//     console.log(rows);
//   } catch (error) {
//     console.error("DB Error", error);
//   }
// };

// testDB();

app.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`);
})
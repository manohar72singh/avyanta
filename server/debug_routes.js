import blogRoutes from "./routes/blogRoutes.js";
console.log("BlogRoutes Type:", typeof blogRoutes);
console.log("BlogRoutes Name:", blogRoutes.name);
console.log("BlogRoutes Stack:", blogRoutes.stack ? "Has stack" : "No stack");
process.exit(0);

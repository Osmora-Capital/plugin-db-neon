import { defineDatabaseDriver } from "@osmoramails/plugin-sdk";

export default defineDatabaseDriver({
	driver: "neon",
	load: () => import("@neondatabase/serverless"),
});

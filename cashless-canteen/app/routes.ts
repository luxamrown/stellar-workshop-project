import {
  type RouteConfig,
  route,
  index,
  layout,
  prefix,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),

  route("etalase", "routes/etalase.tsx"),
  route("topup", "routes/topup.tsx"),
  route("dashboard", "routes/dashboard.tsx"),



] satisfies RouteConfig;

import { Navigate, Route, Routes } from "react-router-dom";
import { routeConfig } from "./config.jsx";

const renderRoutes = (routes) => {
  return (
    routes.map((item) => {
      if (item.redirect != null) {
        return (
          <Route
            key={item.path}
            path={item.path}
            element={<Navigate to={item.redirect} replace />}
          />
        );
      }
      const { path, Component, children, index } = item;
      if (index) {
        return <Route key="index" index element={<Component />} />;
      }
      if (children && children.length > 0) {
        return (
          <Route key={path} path={path} element={<Component />}>
            {renderRoutes(children)}
          </Route>
        );
      }
      return <Route key={path} path={path} element={<Component />} />;
    })
  )
}

export function AppRoutes() {
  return <Routes>{renderRoutes(routeConfig)}</Routes>;
}

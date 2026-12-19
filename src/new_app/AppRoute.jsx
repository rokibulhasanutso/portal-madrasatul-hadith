import React from 'react';
import { Route } from "react-router-dom";


const AppRoute = () => {
  return (
    <>
      <Route index element={<div>Hello, this is new.</div>} />
    </>
  );
};

export default AppRoute;
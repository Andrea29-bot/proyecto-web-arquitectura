import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Páginas
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import DashboardAdmin from "./pages/DashboardAdmin";
import DashboardArchitect from "./pages/DashboardArchitect";
import DashboardClient from "./pages/DashboardClient";

import Projects from "./pages/Projects";
import CreateProject from "./pages/CreateProject";

import QuotationsClient from "./pages/QuotationsClient";
import QuotationsAdmin from "./pages/QuotationsAdmin";
import QuotationsArchitect from "./pages/QuotationsArchitect";
import QuotationsListClient from "./pages/QuotationsListClient";

import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

import Users from "./pages/Users";
import CreateUser from "./pages/CreateUser";
import EditUser from "./pages/EditUser";

import ArchitectUploadProject from "./pages/ArchitectUploadProject";
import ArchitectProjects from "./pages/ArchitectProjects";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* DASHBOARDS */}
        <Route path="/admin" element={<DashboardAdmin />} />
        <Route path="/architect" element={<DashboardArchitect />} />
        <Route path="/client" element={<DashboardClient />} />

        {/* USERS */}
        <Route path="/admin/users" element={<Users />} />
        <Route path="/admin/users/create" element={<CreateUser />} />
        <Route path="/admin/users/edit/:id" element={<EditUser />} />

        {/* PROJECTS */}
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/create" element={<CreateProject />} />

        {/* QUOTATIONS */}
        <Route path="/client/quotations" element={<QuotationsClient />} />
        <Route path="/quotations/admin" element={<QuotationsAdmin />} />
        <Route path="/quotations/architect" element={<QuotationsArchitect />} />
        <Route path="/client/my-quotations" element={<QuotationsListClient />} />

        {/* OTHERS */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/architect/projects" element={<ArchitectProjects />} />
        <Route path="/architect/projects/upload" element={<ArchitectUploadProject />} />

      </Routes>
    </BrowserRouter>
  );
}

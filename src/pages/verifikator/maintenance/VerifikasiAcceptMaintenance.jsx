import React from "react";
import { useNavigate } from "react-router-dom";
import "./VerifikasiAcceptMaintenance.css";

export default function VerifikasiAcceptMaintenance() {
  const navigate = useNavigate();

  return (
    <div className="page-wrapper">
      <nav className="navbar">
        <div className="navbar-left">
          <img src="/logo.png" alt="Logo" className="logo" />
          <span className="brand">SIPRIMA</span>
        </div>
        <div className="navbar-center">
          <a href="/Dashboard" className="active">
            Dashboard
          </a>
          <a href="/Dashboard">Maintenance</a>
        </div>
        <div className="navbar-right">
          <div
            className="icon"
            onClick={() => navigate("/notifikasi-user-dinas")}
          >
            🔔
          </div>
          <div className="profile">👤</div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span onClick={() => navigate("/Dashboard-verifikator")}>
          Dashboard
        </span>{" "}
        {">"} Notification
      </div>

      {/* Main content */}
      <div className="main-content">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-scroll">
            <button className="sidebar-btn">Maintenance Laptop</button>
            <button className="sidebar-btn">Maintenance Komputer</button>
            <button className="sidebar-btn">Data Cloud</button>
            <button className="sidebar-btn">Server</button>
            <button className="sidebar-btn">Microsoft Office</button>
            <button className="sidebar-btn">Router</button>
            <button className="sidebar-btn">Printer</button>
            <button className="sidebar-btn">Firewall</button>
          </div>
        </aside>

        {/* Maintenance detail panel */}
        <section className="maintenance-detail">
          <div className="maintenance-card">
            <div className="maintenance-header">
              <h3>Maintenance Laptop</h3>
              <span className="maintenance-date">10/10/2025 - 17:23:34 PM</span>
            </div>
            <div className="maintenance-body">
              <p>
                <b>Kategori</b> :{" "}
              </p>
              <p>
                <b>Nama Maintenance</b> :{" "}
              </p>
              <p>
                <b>Kode Maintenance</b> :{" "}
              </p>
              <p>
                <b>Penanggung Jawab</b> :{" "}
              </p>
              <p className="maintenance-id">
                <b>ID MAINTENANCE :</b>
              </p>
              <p>
                <b>Kondisi Maintenance</b> :{" "}
              </p>
              <p>
                <b>Deskripsi Maintenance</b> :{" "}
              </p>
            </div>
          </div>

          {/* <button
            className="maintenance-btn"
            onClick={() => navigate("/InputMaintenance1")}
          >
            Maintenance
          </button> */}
        </section>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAssetContext } from "../../../contexts/AssetContext";
import { addAsset as apiAddAsset } from "../../../api";
import "./konfirmasi-input-aset.css";

export default function KonfirmasiInputAset() {
  const navigate = useNavigate();
  const { assetData, addAsset, resetAssetData } = useAssetContext();
  const [isLoading, setIsLoading] = useState(false);

  // Fungsi untuk memeriksa apakah semua data wajib terisi
  const isDataComplete = () => {
    return (
      assetData.kategori &&
      assetData.namaAset &&
      assetData.subKategori &&
      assetData.kondisiAset &&
      assetData.tanggalPerolehan &&
      assetData.lokasi &&
      assetData.nilaiPerolehan &&
      assetData.deskripsiAset &&
      assetData.status &&
      assetData.penanggungJawab
    );
  };

  const handleConfirm = async () => {
    if (!isDataComplete()) {
      alert("Semua data wajib harus diisi sebelum konfirmasi.");
      return;
    }

    setIsLoading(true);
    // Membuat objek asset baru berdasarkan data yang ada, flat structure sesuai fillable fields
    const newAsset = {
      kategori: assetData.kategori,
      sub_kategori: assetData.subKategori,
      nama: assetData.namaAset,
      lokasi: assetData.lokasi,
      penanggung_jawab: assetData.penanggungJawab,
      tanggal_perolehan: assetData.tanggalPerolehan,
      nilai_perolehan: parseInt(assetData.nilaiPerolehan),
      kondisi: assetData.kondisiAset,
      status: assetData.status,
      lampiran: assetData.doc ? assetData.doc : null, // Jika ada file, akan dihandle di api.js
    };

    try {
      // Mengirim data ke API /api/v1/assets dengan metode POST
      await apiAddAsset(newAsset);

      // Reset data setelah konfirmasi
      resetAssetData();

      // Navigate ke halaman notifikasi
      navigate("/notifikasi-user-dinas");
    } catch (error) {
      console.error("Error adding asset:", error);
      // Tambahkan handling error, misalnya tampilkan pesan error ke user
      alert("Gagal menambahkan asset. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <img src="/logo.png" alt="SIPRIMA" className="logo" />
          <span className="brand-name">SIPRIMA</span>
        </div>

        <nav className="nav">
          <a href="/Dashboard" className="active">
            Dashboard
          </a>
          <a href="/Dashboard">Requests</a>
        </nav>

        <div className="navbar-right">
          <div
            className="icon"
            onClick={() => navigate("/notifikasi-user-dinas")}
          >
            🔔
          </div>
          <div className="profile">👤</div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span onClick={() => navigate("/Dashboard")}>Dashboard</span> {">"}{" "}
        Input Asset
      </div>

      {/* Form Card */}
      <div className="form-card">
        <div
          className="form-header"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
          }}
        >
          <img src="/logo.png" alt="icon" className="form-icon" />
          <h1>Input Asset</h1>
        </div>

        <form className="form-grid">
          <div>
            <label>Kategori Asset</label>
            <input type="text" value={assetData.kategori} readOnly />
          </div>

          <div>
            <label>Nama Asset</label>
            <input type="text" value={assetData.namaAset} readOnly />
          </div>
          <div>
            <label>Sub Kategori</label>
            <input type="text" value={assetData.subKategori} readOnly />
          </div>

          <div>
            <label>Kondisi Asset</label>
            <input type="text" value={assetData.kondisiAset} readOnly />
          </div>
          <div>
            <label>Tanggal Perolehan Asset</label>
            <input type="date" value={assetData.tanggalPerolehan} readOnly />
          </div>

          <div>
            <label>Lokasi</label>
            <input type="text" value={assetData.lokasi} readOnly />
          </div>

          <div>
            <label>Nilai Perolehan Asset</label>
            <input type="number" value={assetData.nilaiPerolehan} readOnly />
          </div>

          {assetData.doc && (
            <div>
              <label>Lampiran Bukti</label>
              <input
                type="text"
                value={assetData.doc.name || "File terlampir"}
                readOnly
              />
            </div>
          )}

          <div className="col-span">
            <label>Deskripsi Asset</label>
            <input type="text" value={assetData.deskripsiAset} readOnly />
          </div>

          <div className="col-span">
            <label>Status</label>
            <input type="text" value={assetData.status} readOnly />
          </div>

          <div className="col-span">
            <label>Penanggung Jawab</label>
            <input type="text" value={assetData.penanggungJawab} readOnly />
          </div>
        </form>

        {/* Buttons */}
        <div className="form-actions">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate("/AsetInput3")}
          >
            Batal
          </button>
          <button
            type="submit"
            className="btn-confirm"
            onClick={handleConfirm}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Konfirmasi"}
          </button>
        </div>
      </div>
    </div>
  );
}

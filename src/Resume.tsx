
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowLeft,
  Download,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

import { profile } from "./portfolio";

const cvPages = [
  "/documents/cv-page-1.jpg",
  "/documents/cv-page-2.jpg",
];

export default function Resume() {
  const [pageNumber, setPageNumber] = useState(1);
  const [zoom, setZoom] = useState(100);

  const totalPages = cvPages.length;

  function previousPage() {
    setPageNumber((page) => Math.max(1, page - 1));
  }

  function nextPage() {
    setPageNumber((page) =>
      Math.min(totalPages, page + 1)
    );
  }

  function zoomIn() {
    setZoom((value) => Math.min(200, value + 20));
  }

  function zoomOut() {
    setZoom((value) => Math.max(60, value - 20));
  }

  return (
    <main className="container resume-page">

      <Link to="/" className="text-link">
        <ArrowLeft size={18} />
        Back to home
      </Link>

      <div className="resume-header">
        <div>
          <p className="eyebrow">
            Professional profile
          </p>

          <h1>Résumé.</h1>

          <p className="resume-description">
            Professional experience, education,
            technical expertise, and qualifications.
          </p>
        </div>

        <a
          href={profile.resume}
          download="Humaida-CV.pdf"
          className="button"
        >
          <Download size={18} />
          Download CV
        </a>
      </div>

      <div className="resume-viewer">

        {/* Toolbar */}
        <div className="resume-toolbar">

          {/* Page Navigation */}
          <div className="resume-controls">

            <button
              type="button"
              aria-label="Previous page"
              title="Previous page"
              disabled={pageNumber <= 1}
              onClick={previousPage}
            >
              <ChevronLeft size={20} />
            </button>

            <span>
              {pageNumber} / {totalPages}
            </span>

            <button
              type="button"
              aria-label="Next page"
              title="Next page"
              disabled={pageNumber >= totalPages}
              onClick={nextPage}
            >
              <ChevronRight size={20} />
            </button>

          </div>

          {/* Zoom Controls */}
          <div className="resume-controls">

            <button
              type="button"
              title="Zoom out"
              aria-label="Zoom out"
              disabled={zoom <= 60}
              onClick={zoomOut}
            >
              <ZoomOut size={20} />
            </button>

            <span>{zoom}%</span>

            <button
              type="button"
              title="Zoom in"
              aria-label="Zoom in"
              disabled={zoom >= 200}
              onClick={zoomIn}
            >
              <ZoomIn size={20} />
            </button>

          </div>

          {/* Download PDF */}
          <a
            href={profile.resume}
            download="Humaida-CV.pdf"
            className="resume-download-icon"
            aria-label="Download CV"
            title="Download CV"
          >
            <Download size={20} />
          </a>

        </div>

        {/* CV Image Preview */}
        <div className="resume-image-container">

          <div
            className="resume-image-wrapper"
            style={{
              width: `${zoom}%`,
              maxWidth: `${850 * zoom / 100}px`,
            }}
          >
            <img
              src={cvPages[pageNumber - 1]}
              alt={`Humaida Curriculum Vitae, page ${pageNumber}`}
              className="resume-image"
              draggable={false}
            />
          </div>

        </div>

      </div>

      <p className="resume-note">
        Curriculum Vitae — Humaida
      </p>

    </main>
  );
}


import React from "react";
import GalleryContent from "../../Gallery";
import DotGrid from "../../components/DotGrid";
import "../../Gallery.css";

export default function Gallery() {
  return (
    <main className="gallery-page">

      {/* DOT GRID BACKGROUND */}
      <div className="gallery-dotgrid-background">
        <DotGrid
          dotSize={4}
          gap={25}
          baseColor="#271e37"
          activeColor="#1C90CE"
          proximity={120}
          returnDuration={1.5}
        />
      </div>

      {/* GALLERY CONTENT */}
      <div className="gallery-content">
        <div className="gallery-heading">
          

          <h1>GALLERY</h1>

          <p>
            Capturing moments, memories, and milestones
            from ACM-W Manipal.
          </p>
        </div>

        <GalleryContent />
      </div>

    </main>
  );
}

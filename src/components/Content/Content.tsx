import React from "react";

interface ContentProps {
  selectedItem: string;
}

const Content: React.FC<ContentProps> = ({ selectedItem }) => {
  return (
    <div style={{ flex: 1, padding: "20px" }}>
      <h1>{selectedItem}</h1>
      <p>Content for {selectedItem} goes here...</p>
    </div>
  );
};

export default Content;
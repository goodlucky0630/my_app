import React from "react";
import SidebarItem from "./SidebarItem";
import styles from "./Sidebar.module.css";

interface SidebarProps {
  items: string[];
  onSelect: (item: string) => void;
  selectedItem: string;
}

const Sidebar: React.FC<SidebarProps> = ({ items, onSelect, selectedItem }) => {
  return (
    <div className={styles.sidebar}>
      {items.map((item) => (
        <SidebarItem
          key={item}
          item={item}
          isSelected={item === selectedItem}
          onClick={() => onSelect(item)}
        />
      ))}
    </div>
  );
};

export default Sidebar;
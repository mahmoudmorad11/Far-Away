import { useState } from "react";
import Item from "./Item";

const PackingList = ({ items, onItemDelete, onToggleItem }) => {
  const [sortBy, setSortBy] = useState("input");

  let sortedItems;

  if (sortBy === "input") sortedItems = items;
  if (sortBy === "description")
    sortedItems = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));

  if (sortBy === "packed")
    sortedItems = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));

  if (sortBy)
    return (
      <div className="list">
        <ul style={{ overflow: "hidden" }}>
          {sortedItems.map((item) => (
            <Item
              item={item}
              onItemDelete={onItemDelete}
              onToggleItem={onToggleItem}
              key={item.id}
            />
          ))}
        </ul>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort By Default order</option>
          <option value="description">Sort By Description</option>
          <option value="packed">Sort By Packed Status</option>
        </select>
      </div>
    );
};

export default PackingList;

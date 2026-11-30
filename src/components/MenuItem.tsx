import type { MenuItem } from "../types";

type MenuItemProps = {
  item: MenuItem;
  addItem: (item:MenuItem) => void;
};

export default function MenuItem({ item, addItem }: MenuItemProps) {
  return (
    <button
      onClick={() => addItem(item)}
      className="border-2 border-teal-400 px-3 hover:bg-teal-200 
                        w-full flex justify-between text-lg 
                        rounded-lg"
    >
      <p>{item.name}</p>
      <p className="font-black">${item.price}</p>
    </button>
  );
}

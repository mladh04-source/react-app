import { useState } from "react";
import './ListGroup.css'



interface Props {
  items: string[];
  heading: string;
  onSelectItem?: (item: string) => void;
}


function ListGroup({items, heading, onSelectItem}: Props) {
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const itemMapper = items.map((item, index) => (
    <li className={selectedIndex === index? "list-group-item active": "list-group-item"} key={item} onClick={ () => {setSelectedIndex(index);}}>
      {" "}
      {item}{" "}
    </li>
  ));

  return (
    <>
      <h1>{ heading }</h1>
      {items.length === 0 && <p> No item found </p>}
      <ul className="listGroup">{itemMapper}</ul>
    </>
  );
}

export default ListGroup;

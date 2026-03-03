import React, { useEffect, useState } from "react";
import "./index.scss";
import Collection from "./Collection";

function App() {
  const categorys = [
    { name: "Все" },
    { name: "Море" },
    { name: "Горы" },
    { name: "Архитектура" },
    { name: "Города" },
  ];

  const [collections, setCollections] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
	const [page, setPage]=useState(0)
  const [category, setCategory] = useState(0);
  const [value, setValue] = useState("");

	console.log(collections)

  async function getCollection() {
		const categoryId = category ? `category=${category}` : "";
		// const page =

    try {
      setIsLoading(true);
      const response = await fetch(
        `https://69a52226885dcb6bd6a76339.mockapi.io/fotos?page=${page + 1}&limit=3&${categoryId}`,
      );

      if (!response.ok) {
        throw new Error("Ошибка запроса");
      }

      const data = await response.json();
      setCollections(data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getCollection();
  }, [category, page]);

  return (
    <div className="App">
      <h1>Моя коллекция фотографий</h1>
      <div className="top">
        <ul className="tags">
          {categorys.map((obj, index) => (
            <li
              onClick={() => setCategory(index)}
              className={`${index === category ? "active" : ""}`}
              key={obj.name}
            >
              {obj.name}
            </li>
          ))}
        </ul>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="search-input"
          placeholder="Поиск по названию"
        />
      </div>
			
      <div className="content">
        {isLoading
          ? <h2>Идет загрузка...</h2>
          : collections
              .filter((obj) =>
                obj.name.toLowerCase().includes(value.toLowerCase()),
              )
              .map((obj, index) => (
                <Collection key={index} name={obj.name} images={obj.photos} />
              ))}
      </div>
      <ul className="pagination">
				{[...Array(3)].map((_, i)=><li key={i} onClick={()=>setPage(i)} className={`${page + 1 === i + 1 ? 'active': ''}`}>{i+1}</li>)}
      </ul>
    </div>
  );
}

export default App;

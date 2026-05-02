import React, { useEffect, useState } from "react";
import Card from "../components/card";

const Home = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getData = async () => {
    try {
      const a = await fetch("https://dummyjson.com/posts");
      const b = await a.json();
      console.log(b.posts);
      setData(b.posts);
    } catch (error) {
      console.log(error);
    } finally {
     setLoading(false);
    }
  };
  useEffect(() => {
    getData();
  }, []);

  return (
    <>
    <div className="grid grid-cols-3 gap-6">
      {loading ? (
        <p>Loading...</p>
      ) : (
        data.map((each) => (
          <div key={each.id}>
            <Card title={each.title} body={each.body} />
          </div>
        ))
      )}
    </div>
    </>
  );
};

export default Home;

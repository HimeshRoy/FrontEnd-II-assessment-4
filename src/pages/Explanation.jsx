import React from "react";

const Explanation = () => {
  return (
    <>
      <div className="p-5 w-auto">
        {/*Props*/}
        <div className="border-2 rounded-xl p-10 my-2">
          <h2 className="text-2xl font-bold">Props</h2>
          <ul className="list-disc">
            <li className="text-xl">
              Props (short for properties) are used to pass data from one
              component to another, usually from parent to child. Props are
              read-only and cannot be modified by the child component.
            </li>
            <li className="text-xl">
              In this project, the Home component sends data (title and body) to
              the Card component using props. The Card component receives and
              displays this data.
            </li>
          </ul>
        </div>

        <div className="border-2 rounded-xl p-10 my-2">
          {/*State*/}
          <h2 className="text-2xl font-bold mt-5">State</h2>
          <ul className="list-disc">
            <li className="text-xl">
              State is used to store and manage dynamic data inside a component.
              When the state changes, the component re-renders automatically.
            </li>
            <li className="text-xl">
              Example: const [data, setData] = useState([]); <br /> const
              [loading, setLoading] = useState(true);
            </li>
          </ul>
        </div>

        <div className="border-2 rounded-xl p-10 my-2">
          {/*useState*/}
          <h2 className="text-2xl font-bold mt-5">useState</h2>
          <ul className="list-disc">
            <li className="text-xl">
              useState is a React Hook used to create and manage state in
              functional components.
            </li>
            <li className="text-xl">
              Example: const [data, setData] = useState([]); <br /> const
              [loading, setLoading] = useState(true);
            </li>
          </ul>
        </div>

        <div className="border-2 rounded-xl p-10 my-2">
          {/*useEffect*/}
          <h2 className="text-2xl font-bold mt-5">useEffect</h2>
          <ul className="list-disc">
            <li className="text-xl">
              useEffect is used to perform side effects such as API calls, data
              fetching, and DOM updates.
            </li>
            <li className="text-xl">
              Example: In this project, useEffect is used to fetch data from an
              API when the component loads. The empty dependency array ensures
              it runs only once.
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Explanation;

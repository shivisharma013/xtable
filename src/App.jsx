import { useRef, useState } from 'react'

import './App.css'

function App() {

  const [data, setData] = useState(
    [

      { date: "2022-09-01", views: 100, article: "Article 1" },

      { date: "2023-09-01", views: 100, article: "Article 1" },

      { date: "2023-09-02", views: 150, article: "Article 2" },

      { date: "2023-09-02", views: 120, article: "Article 3" },

      { date: "2020-09-03", views: 200, article: "Article 4" }

    ]

  )

  const handleSortByDate = () => {
    const sortedData = [...data].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    console.log(sortedData)
    setData(sortedData)
  }
  const handleSortByViews = () => {
    const sortedData = [...data].sort((a, b) => b.views - a.views);
    // console.log(sortedData)
    setData(sortedData)
  }



  return (
    <div>
      <h1>Date and Views Table</h1>
      <div>
        <button onClick={handleSortByDate}>Sort by Date</button>
        <button onClick={handleSortByViews}>Sort by Views</button>
      </div>

      <div>

        <table>
          <thead>
            <tr>
              <td>Date</td>
              <td>Views</td>
              <td>Article</td>
            </tr>
          </thead>

          <tbody>

            {data.map((ele, idx) => <tr key={idx}>
              <td>{ele.date}</td>
              <td>{ele.views}</td>
              <td>{ele.article}</td>
            </tr>)}

          </tbody>
        </table>

      </div>
    </div>
  )
}

export default App

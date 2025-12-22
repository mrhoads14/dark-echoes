import { episodeList } from "./data.js";
import { useState } from "react";

export default function App() {
  const [tvEpisodeList, setTvEpisodeList] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState({});

  const ListOfEpisodes = () => {
    return (
      <div id="list">
        <h2>Episodes</h2>
        <ul>
          {
            tvEpisodeList.map((eachEpisode) => {
              return (
                <li
                  key={eachEpisode.id}
                  onClick={() => { setSelectedEpisode(eachEpisode) }}
                >
                  {eachEpisode.title}
                </li>
              )
            })
          }
        </ul>
      </div>
    )
  }

  const EpisodeDetails = () => {
    return (
      <div id="details">
        <h2>Episode {selectedEpisode.id}</h2>
        <p>{selectedEpisode.title}</p>
        <p>{selectedEpisode.description}</p>
        <button>Watch now!</button>
      </div>
    )
  }

  return (
    <>
      <h1>Dark Echoes</h1>
      <main>
        <ListOfEpisodes />
        {
          selectedEpisode.id ?
            <EpisodeDetails /> :
            <p>Please select an Episode</p>
        }
      </main>
    </>
  )

}

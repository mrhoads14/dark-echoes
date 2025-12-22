import { episodeList } from "./data.js";
import { useState } from "react";

export default function App() {
  const [tvEpisodeList, setTvEpisodeList] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState({});

  const ListOfEpisodes = () => {
    return (
      <>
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
      </>
    )
  }

  const EpisodeDetails = () => {
    return (
      <>
        <h2>Episode {selectedEpisode.id}</h2>
        <p>{selectedEpisode.title}</p>
        <p>{selectedEpisode.description}</p>
        <button>Watch now!</button>
      </>
    )
  }

  return (
    <>
      <h1>Dark Echoes</h1>
      <div>
        <ListOfEpisodes />
        {
          selectedEpisode.id ?
            <EpisodeDetails /> :
            <p>Please select an Episode</p>
        }
      </div>
    </>
  )

}

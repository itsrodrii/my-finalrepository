import { useContext } from "react"
import { PhotoContext } from "../context/PhotoContext"

function PhotoCard({ photo }) {
  const { addPhoto } = useContext(PhotoContext)

  return (
    <div>
      <img src={photo.urls.small} alt={photo.alt_description} />
      <button onClick={() => addPhoto(photo)}>Save</button>
    </div>
  )
}

export default PhotoCard
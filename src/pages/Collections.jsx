import { useContext } from "react"
import { PhotoContext } from "../context/PhotoContext"

function Collections() {
  const { savedPhotos } = useContext(PhotoContext)

  return (
    <div>
      <h1>Saved Photos</h1>
      {savedPhotos.map(photo => (
        <img key={photo.id} src={photo.urls.small} />
      ))}
    </div>
  )
}

export default Collections
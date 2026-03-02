import { useEffect, useState } from "react"
import { getPhotos } from "../services/unsplash"
import PhotoCard from "../components/PhotoCard"

function Home() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadPhotos() {
      const data = await getPhotos()
      setPhotos(data)
      setLoading(false)
    }
    loadPhotos()
  }, [])

  if (loading) return <p>Loading...</p>

  return (
    <div>
      <h1>Photography Inspiration</h1>
      {photos.map(photo => (
        <PhotoCard key={photo.id} photo={photo} />
      ))}
    </div>
  )
}

export default Home
import { useParams } from 'react-router-dom'

const Services = () => {
  const { slug } = useParams()
  const title = slug ? slug.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'Services'

  return (
    <div>
      <h1>{title}</h1>
    </div>
  )
}

export default Services
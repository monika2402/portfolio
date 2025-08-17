import './ProjectTimelineCard.css'
import {AiFillCalendar} from 'react-icons/ai'

const ProjectTimelineCard = props => {
  const {details} = props
  console.log(details)
  return (
    <div className="course-card">
      <img src={details.imageUrl} alt="project" className="image" />
      <div className="card-heading-container">
        <h1 className="card-heading">{details.projectTitle}</h1>
        <div className="time">
          <AiFillCalendar />
          <p>{details.duration}</p>
        </div>
      </div>
      <p className="description">{details.description}</p>
      <a className="visit" href={details.projectUrl}>
        visit
      </a>
    </div>
  )
}

export default ProjectTimelineCard
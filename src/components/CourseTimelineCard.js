import './CourseTimelineCard.css'
import {AiFillClockCircle} from 'react-icons/ai'

const CourseTimelineCard = props => {
  const {details} = props
  return (
    <div className="course-card">
      <div className="card-heading-container">
        <h1 className="card-heading">{details.courseTitle}</h1>
        <div className="time">
          <AiFillClockCircle />
          <p>{details.duration}</p>
        </div>
      </div>
      <p className="description">{details.description}</p>
      <div className="tags-list">
        {details.tagsList.map(tag => (
          <p className="tag" id={tag.id}>
            {tag.name}
          </p>
        ))}
      </div>
    </div>
  )
}

export default CourseTimelineCard
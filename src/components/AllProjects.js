import {Component} from 'react'
import './AllProjects.css'

const categoriesList = [
  {id: 'STATIC', displayText: 'Static'},
  {id: 'RESPONSIVE', displayText: 'Responsive'},
  {id: 'DYNAMIC', displayText: 'Dynamic'},
  {id: 'REACT', displayText: 'React'},
]

const apiStatusConstants = {
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class AllProjects extends Component {
  state = {
    selectedCategory: categoriesList[0].id,
    apiStatus: apiStatusConstants.inProgress,
    projectsList: [],
  }

  componentDidMount() {
    this.getProjectsList()
  }

  getProjectsList = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {selectedCategory} = this.state
    const url = `https://apis.ccbp.in/ps/projects?category=${selectedCategory}`
    const options = {
      method: 'GET',
    }
    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const projectsList = data.projects.map(project => ({
          id: project.id,
          imageUrl: project.image_url,
          name: project.name,
        }))
        this.setState({projectsList, apiStatus: apiStatusConstants.success})
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onCategoryChange = e => {
    this.setState({selectedCategory: e.target.value}, this.getProjectsList)
  }

  renderLoading = () => (
    <div data-testid="loader" className="loader">
      Loading...
    </div>
  )

  renderSuccessView = () => {
    const {projectsList} = this.state
    return (
      <ul className="projects-list">
        {projectsList.map(project => (
          <li className="project-card" key={project.id}>
            <img
              src={project.imageUrl}
              className="project-thumbnail"
              alt={project.name}
            />
            <p className="project-name">{project.name}</p>
          </li>
        ))}
      </ul>
    )
  }

  renderFailureView = () => (
    <div className="failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/projects-showcase/failure-img.png"
        className="failure-image"
        alt="failure view"
      />
      <p className="error-heading">Oops! Something Went Wrong</p>
      <p className="error-message">
        We cannot seem to find the page you are looking for.
      </p>
      <button type="button" className="retry" onClick={this.getProjectsList}>
        Retry
      </button>
    </div>
  )

  renderProjects = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.inProgress:
        return this.renderLoading()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    const {selectedCategory, apiStatus, projectsList} = this.state

    console.log(apiStatus, projectsList)

    return (
      <div className="home-page">
        <div className="body">
          <select
            value={selectedCategory}
            className="select-list"
            onChange={this.onCategoryChange}
          >
            {categoriesList.map(each => (
              <option value={each.id} key={each.id}>
                {each.displayText}
              </option>
            ))}
          </select>
          {this.renderProjects()}
        </div>
      </div>
    )
  }
}

export default AllProjects
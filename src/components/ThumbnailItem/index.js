import {Component} from 'react'
import './index.css'

class ThumbnailItem extends Component {
  render() {
    const {details, onClickThumbnail, isActive} = this.props
    const {id, thumbnailUrl, thumbnailAltText} = details

    const activeClass = isActive ? 'active-thumbnail' : ''

    return (
      <li className="thumbnail-item">
        <button
          type="button"
          className={`thumbnail-button ${activeClass}`}
          onClick={() => onClickThumbnail(id)}
        >
          <img
            src={thumbnailUrl}
            alt={thumbnailAltText}
            className="thumbnail-image"
          />
        </button>
      </li>
    )
  }
}

export default ThumbnailItem

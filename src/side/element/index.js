import './element.css';
import { useState, useRef } from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import SpModal from '../../components/Modal';

function Element(props) {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const [modalShow, setModalShow] = useState(false)
  let img = ''

  const onClose = () => {
    setSelectedFile(null)
    setImagePreviewUrl(null)
    setModalShow(false)
  }

  const handleFileChange = (event) => {
        const file = event.target.files[0];
        setSelectedFile(file);
        // You can now process the selected file, e.g., upload it to a server
        setImagePreviewUrl(URL.createObjectURL(file));
        setModalShow(true)
      };

  const handleButtonClick = () => {
        fileInputRef.current.click(); // Programmatically clicks the hidden input
      }; 

  if(props.element.image){
    img = props.element.image;
  }

  return (
    <div className='element'>
          <div>
            <img src={"data:image/png;base64," + img} alt="Test" />
          </div>
          <input
            type="file"
            ref={fileInputRef} // Used to reference the DOM element
            onChange={handleFileChange} // Handles file selection
            style={{ display: 'none' }} // Hides the input element
          />
          <div style={{position: 'absolute', right: '0', top: '0'}}>
            <FontAwesomeIcon className='menu-icon' icon={faTrash} />
            <FontAwesomeIcon onClick={handleButtonClick} className='menu-icon' icon={faPlus} />
          </div>
          <SpModal
            show={modalShow}
            file={imagePreviewUrl}
            onHide={() => onClose()}
          />
    </div>
  );
}

export default Element;

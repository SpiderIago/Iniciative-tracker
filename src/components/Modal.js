import Modal from 'react-bootstrap/Modal';
import { Button } from 'react-bootstrap';
import { useRef } from 'react';

function SpModal(props) {

    const imgRef = useRef<HTMLImageElement>(null)

  return (
    <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          Modal heading
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <img
            style={{width: "100%"}}
            //ref={imgRef}
            alt="Crop me"
            src={props.file}
            //onLoad={onImageLoad}
          />
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={props.onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default SpModal;
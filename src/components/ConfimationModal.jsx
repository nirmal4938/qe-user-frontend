import { Button, Modal } from "@themesberg/react-bootstrap";
import React from "react";

const ConfimationModal = ({ show, setShow, onSuccess, onFaliure }) => {
  const handleClose = () => setShow(false);

  const handleSuccess = () => {
    handleClose();
    if (onSuccess) {
      onSuccess();
    }
  };

  const handleFaliure = () => {
    handleClose();
    if (onFaliure) {
      onFaliure();
    }
  };

  return (
    <Modal as={Modal.Dialog} show={show} onHide={handleClose}>
      <Modal.Body>
        <h2>Are You Sure</h2>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={handleSuccess}>Yes</Button>
        <Button variant="link" className="text-gray" onClick={handleFaliure}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ConfimationModal;

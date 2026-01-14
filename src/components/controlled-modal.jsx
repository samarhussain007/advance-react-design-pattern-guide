import { useState } from "react";
import { styled } from "styled-components";

const ModalBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  overflow: auto;
`;

const ModalBody = styled.div`
  margin: 12% auto;
  padding: 24px;
  background-color: white;
  width: 50%;
`;

export const ControlledModal = ({
  shouldDisplay,
  onRequestClose,
  children,
}) => {
  return shouldDisplay ? (
    <ModalBackground onClick={onRequestClose}>
      <ModalBody onClick={(e) => e.stopPropagation()}>
        <button onClick={onRequestClose}>Close</button>
        {children}
      </ModalBody>
    </ModalBackground>
  ) : null;
};

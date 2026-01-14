import React, { useState } from "react";

export const ControlledFlow = ({ children, currentStepIndex, onNext }) => {
  const goNext = (stepData) => {
    onNext(stepData);
  };
  const currentChild = React.Children.toArray(children)[currentStepIndex];

  if (React.isValidElement(currentChild)) {
    return React.cloneElement(currentChild, {
      goNext,
    });
  }
  return currentChild;
};

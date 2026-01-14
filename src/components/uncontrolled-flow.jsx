import React, { useState } from "react";

export const UncontrolledFlow = ({ children, onDone }) => {
  const [data, setData] = useState({});
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const goNext = (stepData) => {
    const nextSetIndex = currentStepIndex + 1;

    const updatedDate = {
      ...data,
      ...stepData,
    };

    console.log(updatedDate);
    if (nextSetIndex < children.length) {
      setCurrentStepIndex(nextSetIndex);
    } else {
      onDone(updatedDate);
    }
    setData(updatedDate);
  };

  const currentChild = React.Children.toArray(children)[currentStepIndex];

  if (React.isValidElement(currentChild)) {
    return React.cloneElement(currentChild, {
      goNext,
    });
  }
  return currentChild;
};

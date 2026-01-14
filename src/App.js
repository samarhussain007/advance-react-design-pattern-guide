import "./App.css";
// import { SplitScreen } from './components/split-screen';
// import { CurrentUserLoader } from "./components/current-user-loader";
// import { UserInfo } from "./components/user-info";
// import { UserLoader } from "./components/user-loader";
// import { ResourceLoader } from "./components/resource-loader";
// import { BookInfo } from "./components/book-info";
// import { DataSource } from "./components/data-source";
// import { DataSourceWithRender } from "./components/data-source-with-render";
// import { UncontrolledForm } from "./components/uncontrolled-form";
// import { ControlledForm } from "./components/controlled-form";
// import { ControlledModal } from "./components/controlled-modal";
// import { UncontrolledFlow } from "./components/uncontrolled-flow";
// import { useState, useEffect } from "react";
// import { ControlledFlow } from "./components/controlled-flow";
// import { logProps } from "./components/log-props";
// import { UserInfo } from "./components/user-info";
// import { includeUser } from "./components/include-user";
// import { UserInfoForm } from "./components/user-form";
// import { RecursiveComponent } from "./components/recursive";
// import {
//   RedButton,
//   GreenSmallButton,
//   RedSmallButton,
// } from "./components/composition";
// import ParentComponent from "./components/parent";
// import axios from 'axios';

// const LeftHandComponent = ({title}) => {
//   return <h2 style={{backgroundColor: 'crimson'}}>{title}</h2>;
// };

// const RightHandComponent = ({title}) => {
//   return <h2 style={{backgroundColor: 'blue'}}>{title}</h2>;
// };

// function App() {
//   return (
//     <SplitScreen rightWidth={2} leftWidth={1} >
//       <LeftHandComponent title="Left" />
//       <RightHandComponent title="Right" />
//     </SplitScreen>
//   )
// }

// function App() {
//   return (
// <>
// <RegularList items={authors} resourceName="author" itemComponent={LargeAuthorListItem} />
// <RegularList items={books} resourceName="book" itemComponent={LargeBookListItem} />
// <NumberedList items={authors} resourceName="author" itemComponent={LargeAuthorListItem} />
// </>
//   )
// }

// const getUserFromServer = async () => {
//   const response = await axios.get('http://localhost:3001/users/3');
//   return response.data;
// }

// const getDataFromLocalStorage = (key) => {
//   return localStorage.getItem(key);
// }

// const Message = ({msg}) => {
//   return <h1>{msg}</h1>;
// }

// function App() {
//   return (
//     <>
//     <DataSourceWithRender getData={getUserFromServer} render={(user) => <UserInfo user={user} />} >
//     </DataSourceWithRender>

//     <DataSource getData={()=>getDataFromLocalStorage('test')} resourceName="msg" >
//       <Message />
//     </DataSource>
//     </>
//   );
// }

// function App() {
//   return (
//     <>
//       <UncontrolledForm />
//       <ControlledForm />
//     </>
//   );
// }
// import { useState } from "react";
// function App() {
//   const [shouldDisplay, setShouldDisplay] = useState(false);
//   return (
//     <>
//       <ControlledModal
//         shouldDisplay={shouldDisplay}
//         onRequestClose={() => setShouldDisplay(false)}
//       >
//         <h1>Hello World</h1>
//       </ControlledModal>
//       <button onClick={() => setShouldDisplay(!shouldDisplay)}>
//         {shouldDisplay ? "Hide Modal" : "Show Modal"}
//       </button>
//     </>
//   );
// }

// const StepOne = ({ goNext }) => {
//   return (
//     <>
//       <h1>Enter your name</h1>
//       <button onClick={() => goNext({ name: "John" })}>Next</button>
//     </>
//   );
// };
// const StepTwo = ({ goNext }) => {
//   return (
//     <>
//       <h1>Enter your age</h1>
//       <button onClick={() => goNext({ age: 27 })}>Next</button>
//     </>
//   );
// };
// const StepThree = ({ goNext }) => {
//   return (
//     <>
//       <h1>Enter your city</h1>
//       <button onClick={() => goNext({ city: "New York" })}>Next</button>
//     </>
//   );
// };

// const StepFour = ({ data }) => {
//   return (
//     <>
//       <h1>Congratulations! You are registered</h1>
//       <button
//         onClick={() => alert(`Welcome ${data.name} ${data.age} ${data.city}`)}
//       >
//         Done
//       </button>
//     </>
//   );
// };

// function App() {
//   return (
//     <>
//       <UncontrolledFlow
//         onDone={(data) => {
//           console.log(data);
//           alert(`Welcome ${data.name} ${data.age} ${data.city}`);
//         }}
//       >
//         <StepOne />
//         <StepTwo />
//         <StepThree />
//       </UncontrolledFlow>
//     </>
//   );
// }

// function App() {
//   const [data, setData] = useState({});
//   const [currentStepIndex, setCurrentStepIndex] = useState(0);

//   const goNext = (stepData) => {
//     setData({ ...data, ...stepData });
//     setCurrentStepIndex(currentStepIndex + 1);
//   };
//   return (
//     <>
//       <ControlledFlow currentStepIndex={currentStepIndex} onNext={goNext}>
//         <StepOne />
//         <StepTwo />
//         {data.age > 25 && <StepThree />}
//         <StepFour data={data} />
//       </ControlledFlow>
//     </>
//   );
// }

// const UserInfoWrapper = logProps(UserInfo);
// const UserInfoWithUser = includeUser(UserInfo, 1);

// function App() {
//   return <UserInfoWithUser />;
// }

// function App() {
//   return <UserInfo userId={1} />;
// }

// const myNestedObject = {
//   key1: "value1",
//   key2: {
//     innerKey1: "innerValue1",
//     innerKey2: {
//       innerInnerKey1: "innerInnerValue1",
//       innerInnerKey2: "innerInnerValue2",
//     },
//   },
//   key3: "value3",
// };

// function App() {
//   return (
//     <>
//       <RecursiveComponent data={myNestedObject} />
//       <RedSmallButton text="Click me" />
//       <GreenSmallButton text="Click me" />
//       <RedButton text="Click me" />
//     </>
//   );
// }

// import mitt from "mitt";

// export const emitter = mitt();

// function App() {
//   return (
//     <>
//       <ParentComponent />
//     </>
//   );
// }

// import { useState } from "react";
// import { createPortal } from "react-dom";
// function App() {
//   const [show, setShow] = useState(false);
//   return (
//     <div style={{ position: "absolute", marginTop: "200px" }}>
//       <h1>Other Content</h1>
//       <button onClick={() => setShow(!show)}>Show</button>
//       <Alert show={show} onClose={() => setShow(false)}>
//         <h1>Alert</h1>
//         <p>This is an alert</p>
//       </Alert>
//     </div>
//   );
// }

// const Alert = ({ show, onClose, children }) => {
//   return show
//     ? createPortal(
//         <div>
//           <button onClick={onClose}>Close</button>
//           {children}
//         </div>,
//         document.querySelector("#alert-holder")
//       )
//     : null;
// };

// const Child = () => {
//   throw new Error("I crashed!");
//   return <h1>Hello World</h1>;
// };

// function App() {
//   return (
//     <>
//       <h1>Hello World</h1>
//       <Child />
//     </>
//   );
// }

// import { useState } from "react";
// import { createPortal } from "react-dom";
// function App() {
//   const [show, setShow] = useState(false);
//   return (
//     <div
//       onClickCapture={() => console.log("outer div clicked")}
//       style={{ position: "absolute", marginTop: "200px" }}
//     >
//       <h1>Other Content</h1>
//       <button onClick={() => setShow(!show)}>Show</button>
//       <Alert show={show} onClose={() => setShow(false)}>
//         <h1>Alert</h1>
//         <p>This is an alert</p>
//       </Alert>
//     </div>
//   );
// }

// const Alert = ({ show, onClose, children }) => {
//   return show
//     ? createPortal(
//         <div onClickCapture={() => console.log("inner div clicked")}>
//           <button onClick={onClose}>Close</button>
//           {children}
//         </div>,
//         document.querySelector("#alert-holder")
//       )
//     : null;
// };

// import { useRef, useState, useLayoutEffect } from "react";

// function App() {
//   const [show, setShow] = useState(false);
//   const [top, setTop] = useState(0);
//   const buttonRef = useRef(null);

//   useLayoutEffect(() => {
//     if (buttonRef.current === null || !show) {
//       setTop(0);
//       return;
//     }
//     const { bottom } = buttonRef.current.getBoundingClientRect();
//     setTop(bottom + 30);
//   }, [show]);
//   return (
//     <>
//       <button ref={buttonRef} onClick={() => setShow((prev) => !prev)}>
//         Show
//       </button>
//       {show && (
//         <div
//           className="tooltip"
//           style={{
//             top: `${top}px`,
//           }}
//         >
//           some text ...
//         </div>
//       )}
//     </>
//   );
// }

// import { useState, useCallback } from "react";

// function App() {
//   const [showInput, setShowInput] = useState(false);
//   const inputRef = useCallback((input) => {
//     if (input === null) return;
//     input.focus();
//   }, []);
//   return (
//     <>
//       <button onClick={() => setShowInput((prev) => !prev)}>Switch</button>
//       {showInput && <input type="text" ref={inputRef} />}
//     </>
//   );
// }

import { useState, useDeferredValue } from "react";
import { HeavyComponent } from "./components/heavy-component";

function App() {
  const [keyword, setKeyword] = useState("");

  const deferredKeyword = useDeferredValue(keyword);
  return (
    <>
      <input value={keyword} onChange={(e) => setKeyword(e.target.value)} />
      <HeavyComponent keyword={deferredKeyword} />
    </>
  );
}

export default App;

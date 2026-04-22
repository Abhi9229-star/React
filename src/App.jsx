// import ClassBased from "./AllTopics/01_TypesOfComponents/ClassBased"
// import FunctionBased from "./AllTopics/01_TypesOfComponents/FunctionBased"

import Counter from "./AllTopics/02_states/Counter"
import StatesInCBC from "./AllTopics/02_states/StatesInCBC"
import StatesInFBC from "./AllTopics/02_states/StatesInFBC"
import ThemeChange from "./AllTopics/02_states/ThemeChange"
import ToggleRendering from "./AllTopics/02_states/ToggleRendering"
import PropsParent from "./AllTopics/03_props/PropsParent "
import Child1 from "./AllTopics/04_childrenProps/Child1"
import Child2 from "./AllTopics/04_childrenProps/Child2"
import ChildrenProp2 from "./AllTopics/04_childrenProps/ChildrenProp2"
import ChildrenProps from "./AllTopics/04_childrenProps/ChildrenProps"
import UpliftingParent from "./AllTopics/05_stateUplifting/UpliftingParent"
import DrillingParent from "./AllTopics/06_PropsDrilling/DrillingParent"
import ControlledForm2 from "./AllTopics/08_Forms/ControlledForm2"
import ControlledForms1 from "./AllTopics/08_Forms/ControlledForms1"
import ControlledForms3 from "./AllTopics/08_Forms/ControlledForms3"
import ContextProvider from "./TodoApp/ContextProvider"
import TodoWrapper from "./TodoApp/TodoWrapper";
import TodoContextProvider from "./TodoApp/ContextProvider"
import ReactCss from "./AllTopics/09_reactCss/ReactCss"
import Navbar from "./AllTopics/09_reactCss/Navbar"
import TailwindPractice1 from "./AllTopics/10_TailwindCss/TailwindPractice1"
import UncontrolledForm from "./AllTopics/08_Forms/UncontrolledForm"
import LifeCycleInCbc from "./AllTopics/lifeCycle/LifeCycleInCbc"
import LifeCyckeInFbc from "./AllTopics/lifeCycle/LifeCyckeInFbc"
import Todos from "./AllTopics/12_Fetch/Todos"
import Products from "./AllTopics/12_Fetch/Products"
import MemoExample from "./AllTopics/14_MemoAndCallback/MemoExample"
import Dashboard from "./AllTopics/16_Routing/Dashboard"
import ContextParent from "./AllTopics/07_context/ContextParent"
import ParentHOC from "./AllTopics/15_Hoc/ParentHOC"
import ReduxCounter from "./AllTopics/18_Redux/ReduxCounter"
// import { VirtualizedList } from "./AllTopics/19_virtualization/VirtualizedList"
import CrudApp from "./AllTopics/20_crudApp/CrudApp"
import Login from "./AllTopics/20_crudApp/pages/Login"
import ErrorCounter from "./AllTopics/22_ErrorBoundary/Counter"
import ErrorBoundaryCBC from "./AllTopics/22_ErrorBoundary/ErrorBoundaryCBC"
import Reducer from "./AllTopics/13_reducer/Reducer"
import { BrowserRouter,Routes,Route } from "react-router-dom"
import Home from "./AllTopics/23_RoutingPractice/Home"
import About from "./AllTopics/23_RoutingPractice/About"
import Contact from "./AllTopics/23_RoutingPractice/Contact"
import ErrorPage from "./AllTopics/23_RoutingPractice/ErrorPage"
import Layout from "./AllTopics/23_RoutingPractice/Layout"
import ChildA from "./AllTopics/24_ContextPractice/ChildA"
// import { useState } from "react"


const App = () => {
    // const [toggle, setToggle] = useState(false);
    // const handleToggle = () => setToggle((prev)=> !prev)
      

    return(
        <>
        {/* <ClassBased/>
        <FunctionBased/>   */}
        {/* <StatesInFBC/> */}
        {/* <ThemeChange/> */}
        {/* <Counter/> */}
        {/* <ToggleRendering/> */}
        {/* <StatesInCBC/> */}
        {/* <PropsParent/> */}
        {/* <ChildrenProps/> */}
        {/* <ChildrenProp2>
            <Child1/>
            <Child2/>
        </ChildrenProp2> */}
        {/* <UpliftingParent/> */}
        {/* <DrillingParent/> */}
        {/* <ControlledForms1/> */}
        {/* <ControlledForm2/> */}
        {/* <ControlledForms3/> */}
       {/* <TodoContextProvider>
        <TodoWrapper />
      </TodoContextProvider> */}
      {/* <ReactCss/> */}
      {/* <Navbar/> */}
     {/* <TailwindPractice1/> */}
    {/* <UncontrolledForm/> */}
    {/* <LifeCycleInCbc/> */}
    {/* <button onClick={handleToggle}> toggle me</button>
    {toggle && <LifeCycleInCbc/>} */}
{/* <LifeCycleInCbc/> */}
{/* <LifeCyckeInFbc/> */}
{/* <Todos/>
         */}
         {/* <Products/> */}
         {/* <MemoExample/> */}
         {/* <Dashboard/> */}
         {/* <ContextProvider>
            <ContextParent/>
         </ContextProvider> */}
         {/* <ParentHOC/> */}
         {/* <ReduxCounter/3> */}
         {/* <VirtualizedList/> */}
         {/* <CrudApp/> */}
        {/* <ErrorBoundaryCBC>
             <ErrorCounter />
        </ErrorBoundaryCBC> */}
        {/* <Reducer/> */}
        {/* <BrowserRouter>
        <Routes>
            <Route path ="/" element= {<Home/>}></Route>
            <Route index element={<Layout/>}/>
            <Route path="/about" element = {<About/>}></Route>
            <Route path="/contact" element = {<Contact/>}></Route>
            <Route path = "*" element = {<ErrorPage/>}></Route>
        </Routes>
        
        </BrowserRouter> */}
        <ChildA/>


        </>
    )
}

export default App
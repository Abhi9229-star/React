import React , {Component} from "react"

export default class LifeCycleInCbc extends Component{
    constructor(){
        super()
        console.log("I am Constructor");
        this.state = {count : 0}
        
    }

    increment = () => {
        this.setState((prev)=> ({count : prev.count+1}))
    }

    componentDidMount(){
        console.log("component mounted successfully");
        
    }

    componentDidUpdate(){
        console.log("component updated successfully");
        this.id = setInterval(()=> {
            console.log("API CALL");
            
        },2000)
        
    }
componentWillUnmount(){
    console.log("component unmounted successfully");
    clearInterval(this.id)
    
}
    render(){
        console.log( " I am render");
        
    
   
        return(
            <div className="p-5">
                <h1 className = "text-center text-4xl">Learn Lifecycle of a Component {this.state.count}</h1>
                <button onClick={this.increment}>Increment</button>
            </div>
        )

    }
}
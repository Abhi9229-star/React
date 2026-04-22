

// eslint-disable-next-line no-unused-vars
const Hoc = (Wrapper) => {
    let data = "hii"
   
    return () => {
        return <Wrapper data={data} />
    }


}

export default Hoc
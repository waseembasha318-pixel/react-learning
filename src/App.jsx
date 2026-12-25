import './App.css'

function App() {

  let name="waseem"

  let students={
    "id":101,
    "name":"rahul",
    "course":"python"

    
  }

  let names=["ravi","akash","waseem","bhumika","ramu"]
 

  return (
    <>

    <h1>hello {name}</h1>
    <h3> here students datails are,id is {students.id},name is {students.name},and course is {students.course}</h3>

    <p>there are students and there names is {

        names.map(iteam=>(
        <span>{iteam},</span>
      ))

      
      }</p>


   <ul>
    {
      names.map(iteam=>(
        <li>{iteam}</li>
      ))
    }
   </ul>
     
    
     
    </>
  )
}

export default App

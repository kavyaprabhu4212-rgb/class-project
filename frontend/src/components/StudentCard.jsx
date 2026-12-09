

function StudentCard(props)
{
  return(
    <div>
      <h2 className="text-lg font-bold">
        {props.Name}
        
      </h2>
      {props.roll}
      <p className="mt-2 text-3xl text-blue-600">
      </p>
    </div>
  )
}
export default StudentCard
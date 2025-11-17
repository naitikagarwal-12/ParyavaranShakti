const Button = ({task, classname}) => {
  return (
    <button className= {`py-2 px-3 rounded-lg ${classname}`}>
      {task}
    </button>
  )
}

export default Button
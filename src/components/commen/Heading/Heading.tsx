import { memo } from "react"

const Heading = memo(({title}:{title:string}) => {

  return (
    <div>
        <h2>{title}</h2>

    </div>
  )
})

export default Heading

import { CentresPage } from "@/components/centres/CentresPage"
import { centres } from "@/data/homepage"

const Centres = () => {


  return (
    <div>
        <CentresPage centres={centres}/>
    </div>
  )
}

export default Centres
import { CentreDetails } from "@/components/centres/CentreDetails"
import { centres } from "@/data/homepage"
import { Suspense } from "react"

export default async function CentrePage({params}: {
  params: Promise<{centreId: string}>
}){

  const {centreId} = await params;

  const selectedCentre = centres.find(centre => centre.id === centreId)

  return <Suspense>
    <CentreDetails centre={selectedCentre!}/>
  </Suspense>
}
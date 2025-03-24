import React from 'react'
import { useParams } from 'react-router-dom'

import { IdParams } from '../../Params'
import CarePlanTable from './CarePlanTable'

const ViewCarePlans = () => {
  const { id } = useParams<IdParams>()

  return <CarePlanTable patientId={id} />
}

export default ViewCarePlans

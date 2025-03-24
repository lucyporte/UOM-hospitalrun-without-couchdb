import React from 'react'
import { useParams } from 'react-router-dom'

import { IdParams } from '../../Params'
import CareGoalTable from './CareGoalTable'

const ViewCareGoals = () => {
  const { id } = useParams<IdParams>()

  return <CareGoalTable patientId={id} />
}

export default ViewCareGoals

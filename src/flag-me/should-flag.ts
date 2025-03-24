import Patient from '../shared/model/Patient'
import { FlagMeConfig } from './config'
import { FlagMeResponse, FlagMeFlags } from './flag-me-flags'

const snomedRegex = /\d+/

export async function getFlagMeFlags(patient: Patient) {
  const flags: FlagMeFlags = {
    hearing: false,
    vision: false,
  }

  const defaultResponse: FlagMeResponse = {
    isSuccess: true,
    flags: flags
  }

  if (
    FlagMeConfig.CODE_CHECKER_URL === undefined ||
    FlagMeConfig.CODE_CHECKER_SECRET === undefined
  ) {
    return { isSuccess: false, reason: "CODE_CHECKER_URL or CODE_CHECKER_SECRET not set" }
  }

  if (patient.diagnoses === undefined) {
    return defaultResponse
  }

  let snomedCodes: string[] = []
  patient.diagnoses.forEach((diagnosis) => {
    const matches = diagnosis.note.match(snomedRegex)
    if (matches !== null) {
      snomedCodes = snomedCodes.concat(matches)
    }
  })

  if (snomedCodes.length === 0) {
    return defaultResponse
  }

  let codeCheck;
  try {
    const response = await fetch(
      `${FlagMeConfig.CODE_CHECKER_URL}?codes=${snomedCodes.join(',')}`,
      {
        headers: {
          Authorization: `Bearer ${FlagMeConfig.CODE_CHECKER_SECRET}`,
        },
        mode: 'cors',
      },
    )

    if (!response.ok) {
      throw Error
    }

    codeCheck = await response.json()

    if (codeCheck.status !== 'OK') {
      throw Error
    }

  } catch {
    return { isSuccess: false, reason: "Failed to fetch - is code checker server running or sending correct responses?" }
  }


  const newFlags: FlagMeFlags = {
    hearing: codeCheck.show_hi_flag,
    vision: codeCheck.show_vi_flag
  }
  return { isSuccess: true, flags: newFlags }

}


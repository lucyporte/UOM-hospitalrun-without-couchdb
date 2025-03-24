export type FlagMeFlags = {
  hearing: boolean
  vision: boolean
}

export type FlagMeResponse = {
  isSuccess: true, flags: FlagMeFlags
} | {
  isSuccess: false, reason: string
}

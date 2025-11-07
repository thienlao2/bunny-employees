import { $request, CustomError } from 'api'
import {
 MasteryCategoryReportResponse
} from 'types'

export const getEmployees = async (
    accessToken: string,
    mode: string,
    selectedOption: string,
): Promise<MasteryCategoryReportResponse> => {
    try {
        const Url =`mastery-categories/report-on-masters/${selectedOption}`
console.log(selectedOption)
        const res = await $request(accessToken, mode).get(Url, {
            throwHttpErrors: false,
        })

        const status = res.status
        const body = await res.text()

        if (status >= 400) {
            console.error('[getEmployees] Error status:', status)
            console.error('[getEmployees] Response body:', body)
            throw new Error(`Failed with status ${status}`)
        }

        return JSON.parse(body)
    } catch (error) {
        console.error('[getEmployees] Exception thrown:', error)
        throw error
    }
}


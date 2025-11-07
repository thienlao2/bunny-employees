import { $request } from 'api'

export const postStudyComment = async (
    accessToken: string,
    mode: string,
    employeeId: string,
    comment: string
): Promise<void> => {
    try {
        const url = `employees/${employeeId}/study-comment?comment=${encodeURIComponent(comment)}`

        const res = await $request(accessToken, mode).post(url, {
            throwHttpErrors: false,
        })

        const status = res.status
        const body = await res.text()

        if (status >= 400) {
            console.error('[postStudyComment] Error status:', status)
            console.error('[postStudyComment] Response body:', body)
            throw new Error(`Failed with status ${status}`)
        }

        console.log('[postStudyComment] Successfully posted')
    } catch (error) {
        console.error('[postStudyComment] Exception thrown:', error)
        throw error
    }
}

export const deleteStudyComment = async (
    accessToken: string,
    mode: string,
    employeeId: string,
): Promise<void> => {
    try {
        const url = `employees/${employeeId}/study-comment`

        const res = await $request(accessToken, mode).delete(url, {
            throwHttpErrors: false,
        })

        const status = res.status
        const body = await res.text()

        if (status >= 400) {
            console.error('[deleteStudyComment] Error status:', status)
            console.error('[deleteStudyComment] Response body:', body)
            throw new Error(`Failed with status ${status}`)
        }

        console.log('[deleteStudyComment] Successfully deleted')
    } catch (error) {
        console.error('[deleteStudyComment] Exception thrown:', error)
        throw error
    }
}


import {$request} from "api/request";

export const setTrainingTechniques = async (
    accessToken: string,
    mode: string,
    payload: {
        employeeId: string
        techniqueIds: string[]
        startDate: string
        finishDate: string
    }
): Promise<void> => {
    try {
        const url = `techniques/set-training`

        const res = await $request(accessToken, mode).post(url, {
            json: payload,
            throwHttpErrors: false,
        })

        const status = res.status
        const body = await res.text()

        if (status >= 400) {
            console.error('[setTrainingTechniques] Error status:', status)
            console.error('[setTrainingTechniques] Response body:', body)
            throw new Error(`Failed with status ${status}`)
        }

        console.log('[setTrainingTechniques] Successfully set training')
    } catch (error) {
        console.error('[setTrainingTechniques] Exception thrown:', error)
        throw error
    }
}

export const deleteTrainingTechnique = async (
    accessToken: string,
    mode: string,
    trainingId: string,
): Promise<void> => {
    try {
        const url = `techniques/training/${trainingId}`

        const res = await $request(accessToken, mode).delete(url, {
            throwHttpErrors: false,
        })

        const status = res.status
        const body = await res.text()

        if (status >= 400) {
            console.error('[deleteTrainingTechnique] Error status:', status)
            console.error('[deleteTrainingTechnique] Response body:', body)
            throw new Error(`Failed with status ${status}`)
        }

        console.log('[deleteTrainingTechnique] Successfully deleted')
    } catch (error) {
        console.error('[deleteTrainingTechnique] Exception thrown:', error)
        throw error
    }
}


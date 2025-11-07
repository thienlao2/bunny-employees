import {
    createContext,
    useContext,
    useState,
    useEffect,
    FC,
    ReactNode,
    useMemo
} from 'react'
import { useBubbleState } from 'provider'
import { ComponentStateType } from 'main'
import {
    getEmployees as getEmployeesApi
} from 'api/employees'
import {
    postStudyComment as postStudyCommentApi,
    deleteStudyComment as deleteStudyCommentApi
} from 'api/comment'
import {
    setTrainingTechniques as setTrainingTechniquesApi,
    deleteTrainingTechnique as deleteTrainingTechniqueApi
} from 'api/training'
import {
    DropdownOption,
    MasteryCategoryReportResponse, Technique,
} from 'types/index'
import { devOptions, testOptions } from '../helpers/options'
import { devColumnNames, testColumnNames } from '../helpers/columnNames'

interface ReactContextProps {
    children: ReactNode
}

export type DatePeriod = {
    startDate: string,
    endDate: string,
}

interface ContextType {
    isLoading: boolean
    selectedOption: DropdownOption | null
    setSelectedOption: React.Dispatch<React.SetStateAction<DropdownOption | null>>
    range: DatePeriod | null;
    setRange: React.Dispatch<React.SetStateAction<DatePeriod | null>>;
    error: any | null
    apiKey: string | null
    mode: string | null
    link: string
    location: string | null
    employees: MasteryCategoryReportResponse | null
    employeesCount: number | null
    options: DropdownOption[]
    columnNames: Technique[]
    setRefreshTrigger: React.Dispatch<React.SetStateAction<any>>
    getEmployees: (selectedOptionId: string) => Promise<MasteryCategoryReportResponse | void>
    postStudyComment: (employeeId: string, comment: string) => Promise<void>
    deleteStudyComment: (employeeId: string) => Promise<void>
    setTrainingTechniques: (payload: any) => Promise<void>
    deleteTrainingTechnique: (trainingId: string) => Promise<void>
}

const ReactContext = createContext<ContextType>({} as any)

export const useReactContext = () => useContext(ReactContext)

export const ReactContextProvider: FC<ReactContextProps> = ({ children }) => {
    const stateB = useBubbleState<ComponentStateType>()
    const [apiKey, setApiKey] = useState<string | null>(null)
    const [mode, setMode] = useState<string | null>(null)
    const [isLoading, setLoading] = useState(false)
    const [range, setRange] = useState<DatePeriod | null>(null)
    const [error, setError] = useState<any | null>(null)
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [selectedOption, setSelectedOption] = useState<DropdownOption | null>(null)
    const [employees, setEmployees] = useState<MasteryCategoryReportResponse | null>(null)
    const [employeesCount, setEmployeesCount] = useState<number>(0)
    const [options, setOptions] = useState<DropdownOption[]>([])
    const [columnNames, setColumnNames] = useState<Technique[]>([])
    const [location, setLocation] = useState<string | null>(null)

    const link = mode === 'https://api-dev.bunny.ua' ? '/version-21zaz/staff_profile' : mode === "https://api-test.bunny.ua" ? '/version-test/staff_profile' : '/staff_profile'

    useEffect(() => {
        if (stateB?.apiKey && stateB?.mode) {
            setApiKey(stateB.apiKey)
            setMode(stateB.mode)
            setLocation(stateB.location)
            console.log('location',stateB.location, stateB.apiKey)
        }
    }, [stateB?.apiKey, stateB?.mode, stateB.location])

    useEffect(() => {
        console.log('rerender')
        if (apiKey && mode && selectedOption) {
            getEmployees(selectedOption.id)
        }
    }, [apiKey, mode, selectedOption?.id, refreshTrigger])


    useEffect(() => {
        if (mode && !selectedOption) {
            const isDevMode = mode === 'https://api-dev.bunny.ua'
            const defaultOptions = isDevMode ? devOptions : testOptions
            setOptions(defaultOptions)

            if (defaultOptions.length > 0) {
                const matchedOption = location
                    ? defaultOptions.find(opt => opt.id.trim() === location.trim())
                    : null;

                if (matchedOption) {
                    setSelectedOption(matchedOption)
                } else {
                    setSelectedOption(defaultOptions[0])
                }
            }
        }
    }, [mode, selectedOption, location])

    useEffect(() => {
        if (employees) {
            const tableOptions =
                employees.categories.find(cat => cat.masters && cat.masters.length > 0)?.masters[0]?.techniques;

            console.log('✅ techniques from employees:', tableOptions);
            if (tableOptions) {
                setColumnNames([    {
                    techniqueId: '4',
                    techniqueName: 'Дата здачі',
                    ownsTechnique: false
                },
                    {
                        techniqueId: '5',
                        techniqueName: 'Тверді матеріали',
                        ownsTechnique: false
                    },...tableOptions,
                    {
                        techniqueId: '6',
                        techniqueName: 'Комплекс 1.5 години',
                        ownsTechnique: false
                    }
                ]);
            }
        }
    }, [employees]);


    const getEmployees = async (selectedOptionId: string) => {
        if (!apiKey || !mode) return
        setLoading(true)
        try {
            const res = await getEmployeesApi(apiKey, mode, selectedOptionId)
            console.log(res)
            setEmployees(res)
            setEmployeesCount(res.totalMasters)
            setError(null)
            return res
        } catch (err) {
            setError(err)
        } finally {
            setLoading(false)
        }
    }

    const postStudyComment = async (employeeId: string, comment: string) => {
        if (!apiKey || !mode) return
        await postStudyCommentApi(apiKey, mode, employeeId, comment)
    }

    const deleteStudyComment = async (employeeId: string) => {
        if (!apiKey || !mode) return
        await deleteStudyCommentApi(apiKey, mode, employeeId)
    }

    const setTrainingTechniques = async (payload: any) => {
        if (!apiKey || !mode) return
        await setTrainingTechniquesApi(apiKey, mode, payload)
    }

    const deleteTrainingTechnique = async (trainingId: string) => {
        if (!apiKey || !mode) return
        await deleteTrainingTechniqueApi(apiKey, mode, trainingId)
    }

    const value: ContextType = useMemo(() => ({
        isLoading,
        error,
        apiKey,
        mode,
        location,
        link,
        employees,
        selectedOption,
        setSelectedOption,
        employeesCount,
        options,
        columnNames,
        getEmployees,
        postStudyComment,
        deleteStudyComment,
        setTrainingTechniques,
        deleteTrainingTechnique,
        setRefreshTrigger,
        range,
        setRange
    }), [
        isLoading,
        error,
        apiKey,
        mode,
        location,
        employees,
        selectedOption,
        setSelectedOption,
        employeesCount,
        link,
        options,
        columnNames,
        setRefreshTrigger,
        range,
        setRange
    ])

    return (
        <ReactContext.Provider value={value}>
            {children}
        </ReactContext.Provider>
    )
}

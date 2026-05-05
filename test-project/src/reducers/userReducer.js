export const initialState = {
    name : '',
    year : '',
    warning : ''
}

export function userReducer (state, action){

    switch (action.type) {
        case 'SET_NAME' :
            return {
                ...state,
                name : action.payload.trim().toLowerCase()}
        case 'SET_YEAR' : {
            const age
                = new Date().getFullYear() - action.payload
            if(age < 18){
                return {
                    ...state,
                    warning : '18세 이상만 가입 가능합니다.'
                }
            }
            return {
                ...state,
                year :action.payload,
                warning : ''
            }
        }
        case 'RESET':
            return init(action.payload)
        default:
            throw new Error ('모르는 에러')
        }
    }

    export function init(externalData){
        return {
            ...initialState,
            name : externalData.name,
            year : externalData.year
        }
    }

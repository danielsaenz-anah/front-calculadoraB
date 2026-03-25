const AppReducer = (state, action) => {
    switch (action.type) {
        case 'GET_GASTOS' : 
            return {
                //... SPRED OPERATOR, TOMA EL ESTADO ACTUAL Y HACE UNA COPIA
                ...state,
                loading:false,
                gastos: action.payload
            }

        case 'DELETE_GASTO' : 
            return {
                ...state, 
                loading:false,
                gastos: state.gastos.filter(gasto => gasto._id !== action.payload)

            }
        
        case 'ADD_GASTO' : 
            return {
                ...state, 
                loading:false,
                gastos: [action.payload, ...state.gastos]

            }

        case 'GASTOS_ERROR':
            return { 
                 ...state, 
                loading:false,
                error: action.payload 
            }
    }
}

export default AppReducer
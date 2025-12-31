import { useSelector } from "react-redux"

export const ProtectedRoute = ({children}) => {

const {user}=useSelector(state => state.users)
    return (
        <div>
            {user?children:
            <>
                    <h3>עליך להתחבר לאתר כדי לגשת לדף זה</h3>
                    <h5>אם אין לך חשבון, אנא הירשם</h5>
                    </>
            }
        </div>
    )
}

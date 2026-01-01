import { FC } from "react"

type props = {
    err : string
}

const ErrorMessage :FC<props>= ({err}) => {
    return(
        <div className="text-danger fs-6 text-center">{err}</div>
    )
}

export default ErrorMessage
const errorMiddleware = ( err,req,res,next)=> {
    const statuscode = err.statuscode|| 500;
    const errorMessage = err.message|| "Internal Server Error"

    return res.status(statuscode).send({
        success: false,
       
        message: errorMessage,
    })
}

export default errorMiddleware; 
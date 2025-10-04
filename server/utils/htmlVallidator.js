import validator from 'html-validator'


//Function for validating HTML code (syntax checker)
export const validateHTML = async (htmlCode) => {
    try {
     
        const options = {
            data : htmlCode,
            format : 'text'
        }
    
        const res = await validator(options)
        // console.log(res)

        const hasErr = res.toLowerCase().includes('error');
        // console.log(hasErr)

        return {status : hasErr ? 0 : 1 , message : res}
        
    } catch (error) {
        console.log(error)
        return {status : -1, message : error}
    }
}
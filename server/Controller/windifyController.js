import { cssParser } from "../utils/cssParser.js"
import { htmlParser } from "../utils/htmlParser.js"
import { validateHTML } from "../utils/htmlVallidator.js"

export const windifyPostController = async (req, res) => {
    try {
    
        const {htmlCode, cssCode} = req.body
        // console.log("HTML Code : ", htmlCode)
        // console.log("CSS Code : ", cssCode)
 
        //HTML VALIDATION
        const htmlValidationResult = await validateHTML(htmlCode)
        // console.log(typeof htmlValidationResult.message)

        if(htmlValidationResult.status !== 1){
            if(htmlValidationResult.status === -1){
                return res.status(500).json({message : "Internal Server Error"})
            }
            return res.status(200).json({success : 2, message : htmlValidationResult.message})
        }

        //CSS VALIDATION
        const cssValidation = await cssParser(cssCode)
        // console.log(cssValidation)

        if(cssValidation.status === 0){
            return res.status(200).json({success : 3, message : cssValidation.message})
        }

        const cssRecord = cssValidation.record ?? []

        //CODE GENERATION
        const windifyCode = htmlParser(htmlCode, cssRecord)
        // console.log(typeof windifyCode)

        return res.status(200).json({success : 1, message : "Successfully received", code : windifyCode})
        
    } catch (error) {
        console.log(error.message, 'adf')
        return res.status(500).json({message : error.message})
    }
}
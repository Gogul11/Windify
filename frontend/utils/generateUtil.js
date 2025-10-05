import { cssDefCode, htmlDefCode } from "../constants/codeConstants"
import axios from 'axios'

export const generateUtil = async (
    htmlCode, 
    cssCode, 
    setLogs,
    setOutputCode,
    setLogStatus,
    setLoader
) => {

    setLoader(true)

    if(htmlCode === htmlDefCode) {
        setLogStatus(2)
        setLogStatus(prev => [...prev, "HTML code is unchanged"])
        setLoader(false)
        return
    };
    if(cssCode === cssDefCode){
        setLogStatus(2)
        setLogStatus(prev => [...prev, "CSS code is unchanged"])
        setLoader(false)
        return
    }

    try {   

        const res = await axios.post(
            'http://localhost:5000/api/windifyRoute/post',
            {
                htmlCode : htmlCode,
                cssCode : cssCode
            }
        )

        if(res.status === 200){
            switch(res.data.success){
                case 1:
                    setOutputCode(res.data.code)
                    setLogStatus(1)
                    setLogs(prev => [...prev, res.data.message])
                    break
                case 2:
                    setLogStatus(2)
                    setLogs(prev => [...prev, 'HTML ERROR : \n' + res.data.message])
                    break
                case 3:
                    setLogStatus(2)
                    setLogs(prev => [...prev, 'CSS ERROR : \n' + res.data.message])
                    break
            }
        }

        setLoader(false)
    } catch (error) {
        setLogStatus(2)
        setLogs(prev => [...prev, error.message])
        console.log(error)
        setLoader(false)
    }
    
    
}
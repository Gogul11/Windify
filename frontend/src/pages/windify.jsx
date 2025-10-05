import React, {useEffect, useState} from 'react';
import EditorSpace from '../../components/EditorSpace';
import { Link } from 'react-router';
import { generateUtil } from '../../utils/generateUtil';
import { cssDefCode, htmlDefCode } from '../../constants/codeConstants';
import LogViewer from '../../components/logViewer';
import Loader from '../../components/Loader';

const Windify = () => {

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    const [activeButton, setActiveButton] = useState({htmlBtn : true, cssBtn : false, outputBtn : false})

    const [htmlCode, setHtmlCode] = useState(htmlDefCode);
    const [cssCode, setCssCode] = useState(cssDefCode)
    const [outputCode, setOutputCode] = useState(`<!-- Output code -->`)

    const [showLogs, setShowLogs] = useState(false)
    const [logs, setLogs] = useState([])
    const [logStatus, setLogStatus] = useState(0)

    const [loader, setLoader] = useState(false)

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 768);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className='h-screen w-full'>
            <div className="h-[5%] flex items-center justify-between px-4 w-full bg-black max-md:flex-col max-md:h-[10%]">
                <Link
                    to="/"
                    className="text-blue-500 text-2xl font-bold flex items-center justify-center"
                >
                    <img src="/logo.png" className="h-10" alt="" />
                    Windify
                </Link>

                <div className="flex gap-2">
                    <button
                        className={`text-white bg-blue-500 p-1 rounded-lg px-3 hover:bg-blue-600 transition 
                                    ${logStatus === 1 ? 'bg-green-500' : logStatus === 2 ? 'bg-red-500' : 'bg-blue-500'}`}
                        onClick={() => setShowLogs(true)} 
                    >
                        View Logs
                    </button>
                    <button
                        className="text-white bg-blue-500 p-1 rounded-lg px-3 hover:bg-blue-600 transition"
                        onClick={() => generateUtil(htmlCode, cssCode, setLogs, setOutputCode, setLogStatus, setLoader)}
                    >
                        Generate
                    </button>
                    <button
                        className="text-white bg-blue-500 p-1 rounded-lg px-3 hover:bg-blue-600 transition"
                        onClick={() => {
                            navigator.clipboard.writeText(outputCode).then(() => alert("Code Copied Successfully!"))
                        }}
                    >
                        Copy Code
                    </button>
                </div>
            </div>



            {isMobile ? 
                <div className='text-white h-[95%] w-full'>
                    <div className="h-[5%] flex justify-around mt-2 p-1">
                        <button
                            className={`w-25 text-center rounded-md ${activeButton.htmlBtn ? 'underline text-blue-500 font-bold' : 'bg-blue-500'}`} 
                            onClick={() => setActiveButton({ htmlBtn: true, cssBtn: false, outputBtn: false })}>
                            HTML
                        </button>
                        <button
                            className={`w-25 text-center rounded-md ${activeButton.cssBtn ? 'underline text-blue-500' : 'bg-blue-500'}`} 
                            onClick={() => setActiveButton({ htmlBtn: false, cssBtn: true, outputBtn: false })}>
                            CSS
                        </button>
                        <button
                            className={`w-25 text-center rounded-md ${activeButton.outputBtn ? 'underline text-blue-500' : 'bg-blue-500'}`} 
                            onClick={() => setActiveButton({ htmlBtn: false, cssBtn: false, outputBtn: true })}>
                            Output
                        </button>

                    </div>

                    <div className='h-[95%] w-full p-1'>
                        {activeButton.htmlBtn && 
                            <div className='h-full w-full p-1'>
                                <EditorSpace value={htmlCode} setValue={setHtmlCode} lang="html"/>
                            </div>
                        }
                        {activeButton.cssBtn && 
                            <div className='h-full w-full p-1'>
                                <EditorSpace value={cssCode} setValue={setCssCode} lang="css"/>
                            </div>
                        }
                        {activeButton.outputBtn && 
                            <div className='h-full w-full p-1'>
                                <EditorSpace value={outputCode} setValue={setOutputCode} lang="html"/>
                            </div>
                        }
                    </div>
                </div>
                :
                <div className='h-[95%] w-full flex'>
                    <div className='h-full w-1/2 flex flex-col'>
                        <div className='w-full h-1/2 p-1'>
                            <EditorSpace value={htmlCode} setValue={setHtmlCode} lang="html"/>
                        </div>
                        <div className='w-full h-1/2 p-1'>
                            <EditorSpace value={cssCode} setValue={setCssCode} lang="css"/>
                        </div>
                    </div>
                    <div className='h-full w-1/2'>
                        <div className='w-full h-full p-1'>
                            <EditorSpace value={outputCode} setValue={setOutputCode} lang="html"/>
                        </div>
                    </div>
                </div>
            }

           {showLogs && <LogViewer setShowLogs={setShowLogs} logs={logs}/>}

           {loader && <Loader/>}
        </div>
    );
}

export default Windify;

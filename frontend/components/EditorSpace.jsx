import React from "react";
import {Editor} from '@monaco-editor/react'


const EditorSpace = ({ value, setValue, lang}) => {
  return (
    <div className="h-full w-full">
        <Editor
            height="100%"
            width="100%"
            theme="vs-dark"
            language={lang}
            value={value}
            options={{
                fontSize: 14,
                minimap: { enabled: false },
                automaticLayout: true,
                padding: {
                    top: 16,
                    bottom: 16,
                },
            }}
            onChange={(val) => setValue(val)}
        />
    </div>
  );
};

export default EditorSpace;

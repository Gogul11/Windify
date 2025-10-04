import postcss from 'postcss';
import cssnano from 'cssnano';

//Function for traversing css and syntax checker
export const cssParser = async(css) => {

    try {
        
        //Striping off whitespaces
        const minCss = await postcss([cssnano]).process(css, { from: undefined })

        const root = minCss.root
        const cssRecord = []

        //Top - down traversal
        root.walk(node => {
            if(node.type === 'rule'){
               
                const record = {
                    name: node.selector.slice(1),
                    rules: node.nodes?.map(n => ({ prop: n.prop, value: n.value })) ?? []
                };

                cssRecord.push(record)
            }
        })

        // console.log(cssRecord)

        return { status: 1, message: 'CSS parsed successfully!', record : cssRecord};
    
    } catch (error) {
        //If any syntax errors
        return { status: 0, message: error.message};
    }
}

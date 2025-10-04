import * as cheerio from "cheerio"
import { cssToTailwindMap } from "./mapper.js";


//Function for creating tailwind classes
const addTailwindClass = (cls, cssRecord) => {
    const classNames = cls.split(' ')
    let newClass = []

    for(const c in classNames){
        const rule = cssRecord.find(r => r.name === classNames[c])
        if(rule){
            for(const r of rule.rules){
                const windClass = cssToTailwindMap[r.prop] ? cssToTailwindMap[r.prop](r.value) : null
                newClass.push(windClass)
            }
        }
    }

    return newClass.join(' ')
}


//Traversing the html document from top (top - down)
const traverseDoc = (element, cssRecord, $) => {

    const bodyChildren = $(element).children();

    bodyChildren.each((index, element) => {
        if(element.type === 'tag'){

            const attrib = element.attribs

            if(attrib.class){

                const newWindClass = addTailwindClass(attrib.class, cssRecord)
                
                //Appending the new class
                $(element).removeClass(attrib.class)
                $(element).addClass(newWindClass)
            }
            // if(attrib.style){
            //     console.log('hello')
            // }
            traverseDoc(element, cssRecord, $)
        }
    });
}


//Function for generating html with tailwind
export const htmlParser = (htmlCode, cssRecord) => {

    const $ = cheerio.load(htmlCode);

    //Top - down
    traverseDoc($('body'), cssRecord, $)

    return $.html()
}
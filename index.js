import { muvelet, muveletLetrehoz  } from "module";

const input1 = document.createElement("input")
const input2 = document.createElement("input")

document.body.appendChild(input1)
document.body.appendChild(input2)

const eredmeny = document.createElement("div")

document.body.appendChild(eredmeny)

class Gomb
{
    constructor(szam1,szam2)
    {
        this.szam1 = szam1
        this.szam2 = szam2
    }
    #gomb()
    {
        const gomba = document.createElement("button")
        document.body.appendChild(gomba)
        gomba.addEventListener("click", function muveletek()
    {
        return eredmeny.appendChild(muvelet(this.szam1,this.szam2, "+")),
        eredmeny.appendChild(muvelet(this.szam1,this.szam2, "-")),
        eredmeny.appendChild(muvelet(this.szam1,this.szam2, "*"))
    })
    }
}
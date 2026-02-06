
function muvelet(szam1,szam2,callback)
{
    const returne = callback(szam1,szam2)
    return  {returne}
}
function muveletLetrehoz(stringe)
{
    if (stringe === "*")
    {
        return muvelet(szam1,szam2,callback(szam1,szam2)
    ) 
    }
    
}




export {muvelet, muveletLetrehoz}
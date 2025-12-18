import { useMemo, useState, useEffect } from  "react"

export default function App() {

    const data = useMemo(() => {
        let arr = []
        for(let i=1; i<=100; i++) {
            arr.push(`Item ${i}`)
        }
        return arr;
    }, [])

    const [currentPage, setCurrentPage] = useState(1)
    const [dataAsPerPage, setDataAsPerPage] = useState([])

    useEffect(() => {
        const indexOfLastItem = currentPage * itemsPerPage
        const indexOfFirstItem = indexOfLastItem - itemsPerPage
        const updatedData = data?.slice(indexOfFirstItem, indexOfLastItem)
        setDataAsPerPage(updatedData)
    }, [currentPage]);
    
    const itemsPerPage = 10
    const totalPages = Math.ceil(data.length/itemsPerPage)

    const handlePagination = (pageNumber) => {
        if(currentPage >= 1 && currentPage <= totalPages) {
            setCurrentPage(pageNumber)
        }
    }

    const goToNextPage = () => {
        handlePagination(currentPage+1)
    }

    const goToPreviousPage = () => {
        handlePagination(currentPage-1)
    }

    const pages = []
    for(let i=1; i<=totalPages; i++) {
        pages.push(i)
    }
    console.log(currentPage, 'currentPage')
    
    return (
        <>
            {
                dataAsPerPage?.map((item) => (
                    <p>{item}</p>
                ))
            }
            <button disabled={currentPage == 1} onClick={goToPreviousPage}>Prev</button>
            {
                pages?.map((item) => {
                    return <button onClick={() => handlePagination(Number(item))}>{item}</button>
                })
            }
            <button disabled={currentPage == totalPages} onClick={goToNextPage}>Next</button>
        </>
    )
}

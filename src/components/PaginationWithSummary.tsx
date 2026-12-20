import { Pagination } from "@heroui/react"

type PaginationWithSummaryProps = {
  currentPage: number
  totalPages: number
  setCurrentPage: (page: number) => void
}

type PageItem = number | "ellipsis"

export function PaginationWithSummary({
  currentPage,
  totalPages,
  setCurrentPage
}: PaginationWithSummaryProps) {

  const getPageNumbers = (): PageItem[] => {

    // Si hay pocas páginas, mostramos todas
    if (totalPages <= 7) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      )
    }

    const pages: PageItem[] = [1]

    // Agregamos los puntos después de la primera página
    if (currentPage > 4) {
      pages.push("ellipsis")
    }

    const startPage = Math.max(
      2,
      currentPage - 1
    )

    const endPage = Math.min(
      totalPages - 1,
      currentPage + 1
    )

    // Agregamos las páginas cercanas a la actual
    for (
      let page = startPage;
      page <= endPage;
      page++
    ) {
      pages.push(page)
    }

    // Agregamos puntos antes de la última página
    if (currentPage < totalPages - 3) {
      pages.push("ellipsis")
    }

    // Siempre mostramos la última página
    pages.push(totalPages)

    return pages
  }

  return (
    <Pagination className="w-full">

      <Pagination.Content>

        {/* Anterior */}

        <Pagination.Item>
          <Pagination.Previous
            isDisabled={currentPage === 1}
            onPress={() =>
              setCurrentPage(currentPage - 1)
            }
          >
            <Pagination.PreviousIcon />
            <span>Anterior</span>
          </Pagination.Previous>
        </Pagination.Item>


        {/* Números de página */}

        {getPageNumbers().map((page, index) => {

          if (page === "ellipsis") {
            return (
              <Pagination.Item
                key={`ellipsis-${index}`}
              >
                <Pagination.Ellipsis />
              </Pagination.Item>
            )
          }

          return (
            <Pagination.Item key={page}>

              <Pagination.Link
                isActive={page === currentPage}
                onPress={() =>
                  setCurrentPage(page)
                }
              >
                {page}
              </Pagination.Link>

            </Pagination.Item>
          )
        })}


        {/* Siguiente */}

        <Pagination.Item>
          <Pagination.Next
            isDisabled={currentPage === totalPages}
            onPress={() =>
              setCurrentPage(currentPage + 1)
            }
          >
            <span>Siguiente</span>
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>

      </Pagination.Content>

    </Pagination>
  )
}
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
    <Pagination aria-label="Páginas de países" className="mt-6 w-full border-t border-border pt-5">

      <Pagination.Content className="mx-auto justify-center">

        {/* Anterior */}

        <Pagination.Item>
          <Pagination.Previous
            aria-label="Página anterior"
            isDisabled={currentPage === 1}
            onPress={() =>
              setCurrentPage(currentPage - 1)
            }
          >
            <Pagination.PreviousIcon />
            <span className="hidden sm:inline">Anterior</span>
          </Pagination.Previous>
        </Pagination.Item>


        {/* Números de página */}
        <Pagination.Item className="px-3 text-sm text-foreground sm:hidden">
          Página {currentPage} de {totalPages}
        </Pagination.Item>

        {getPageNumbers().map((page, index) => {

          if (page === "ellipsis") {
            return (
              <Pagination.Item
                className="hidden sm:inline-flex"
                key={`ellipsis-${index}`}
              >
                <Pagination.Ellipsis />
              </Pagination.Item>
            )
          }

          return (
            <Pagination.Item key={page} className="hidden sm:inline-flex">

              <Pagination.Link
                aria-label={`Página ${page}`}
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
            aria-label="Página siguiente"
            isDisabled={currentPage === totalPages}
            onPress={() =>
              setCurrentPage(currentPage + 1)
            }
          >
            <span className="hidden sm:inline">Siguiente</span>
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>

      </Pagination.Content>

    </Pagination>
  )
}

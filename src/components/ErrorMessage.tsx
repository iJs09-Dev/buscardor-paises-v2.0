
type ErrorMessageProps = {
    message: string
    onRetry: () => Promise<void>
}

export default function ErrorMessage({message, onRetry} : ErrorMessageProps) {
  return (
    <div className="col-span-full flex min-h-52 items-center justify-center">
      <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-5 text-center dark:border-rose-400/30 dark:bg-rose-400/10">

        <p role="alert" className="text-sm font-medium text-red-800 dark:text-rose-200">
          {message}
        </p>

        <button
            onClick={onRetry}
            className="mt-4 cursor-pointer rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:brightness-110"
        >
            Intentar nuevamente
        </button>

      </div>
    </div>
  )
}


type ErrorMessageProps = {
    message: string
    onRetry: () => Promise<void>
}

export default function ErrorMessage({message, onRetry} : ErrorMessageProps) {
  return (
    <div className="flex min-h-75 items-center justify-center">
      <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-5 text-center">

        <p className="text-sm font-medium text-red-700">
          {message}
        </p>

        <button
            onClick={onRetry}
            className="mt-4 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white"
        >
            Intentar nuevamente
        </button>

      </div>
    </div>
  )
}

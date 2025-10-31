
export function Button(props) {
  return (
    <button {...props} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition cursor-pointer active:scale-95">
        {props.children}
      </button>
  )
}


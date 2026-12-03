const Loading = () => {
    return <div className="flex h-screen w-full justify-center items-center absolute gap-3">
        <div>
            در حال دریافت داده از سرور
        </div>
        <span className="w-5 h-5 rounded-full border-t-2 border-t-black animate-spin"></span>
    </div>
}

export default Loading;
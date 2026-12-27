const Header = () => {
    return (
        <div className="m-2 pb-6 container mx-auto text-center">
            <h1 className="text-3xl font-bold py-2">
               How Things Float
            </h1>
            <p className="text-lg text-gray-600">
                Why a ship of steel floats, but a steel nail sinks
            </p>
            <p className="text-sm text-gray-500 pt-2">
                By <a href="https://decodeaditya.me" target="_blank"className="text-blue-500 hover:underline">Aditya</a>
            </p>
        </div>
    )
}

export default Header
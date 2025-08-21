export default function DesktopContextMenu({
    show,
    coordinates
}: {
    show: boolean;
    coordinates: {
        x: number,
        y: number
    }
}) {
    return (
        <div
            className={`absolute w-32 bg-gray-900 rounded shadow-lg ${show ? 'block' : 'hidden'}`}
            style={{ left: coordinates.x, top: coordinates.y }}
        >
            <ul className="list-none text-sm">
                <li className="hover:bg-gray-700 p-2 cursor-pointer">Wallpaper</li>
                <li className="hover:bg-gray-700 p-2 cursor-pointer">Settings</li>
            </ul>
        </div>
    )
}
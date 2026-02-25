import Card from '../../components/card'

export default function Notification() {
    return (
        <Card>
            <h2 className="text-xl font-bold mb-2">All Notifications</h2>
            <ul className="space-y-2">
                <li>🔔 New message from user</li>
                <li>📦 Old notification 1</li>
                <li>🔔 System update available</li>
                <li>📦 Old notification 2</li>
            </ul>
        </Card>
    );
}
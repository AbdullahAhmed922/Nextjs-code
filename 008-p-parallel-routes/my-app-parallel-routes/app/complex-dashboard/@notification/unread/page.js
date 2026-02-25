import Card from '../../../components/card'

export default function UnreadNotifications() {
    return (
        <Card>
            <h2 className="text-xl font-bold mb-2">Unread Notifications</h2>
            <ul className="space-y-2">
                <li>🔔 New message from user</li>
                <li>🔔 System update available</li>
                <li>🔔 Your report is ready</li>
            </ul>
        </Card>
    );
}

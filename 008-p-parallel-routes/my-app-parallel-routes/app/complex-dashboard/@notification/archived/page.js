import Card from '../../../components/card'

export default function ArchivedNotifications() {
    return (
        <Card>
            <h2 className="text-xl font-bold mb-2">Archived Notifications</h2>
            <ul className="space-y-2">
                <li>📦 Old notification 1</li>
                <li>📦 Old notification 2</li>
                <li>📦 Old notification 3</li>
            </ul>
        </Card>
    );
}

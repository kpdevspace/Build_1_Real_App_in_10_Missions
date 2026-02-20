import SwiftUI

struct TaskItem: Identifiable {
    let id = UUID()
    var title: String
}

struct ContentView: View {
    @State private var tasks: [TaskItem] = [
        TaskItem(title: "Math worksheet"),
        TaskItem(title: "Physics summary")
    ]

    var body: some View {
        NavigationStack {
            List(tasks) { task in
                NavigationLink(task.title) {
                    TaskDetailView(task: task)
                }
            }
            .navigationTitle("Tasks")
        }
    }
}

struct TaskDetailView: View {
    let task: TaskItem

    var body: some View {
        VStack(spacing: 12) {
            Text("Task Detail")
                .font(.title2.bold())
            Text(task.title)
        }
        .navigationTitle("Detail")
    }
}

#Preview {
    ContentView()
}

import SwiftUI

struct ContentView: View {
    var body: some View {
        ZStack {
            LinearGradient(colors: [.blue.opacity(0.2), .purple.opacity(0.2)],
                           startPoint: .topLeading,
                           endPoint: .bottomTrailing)
                .ignoresSafeArea()

            VStack(spacing: 16) {
                Image(systemName: "person.crop.circle.fill")
                    .resizable()
                    .scaledToFit()
                    .frame(width: 110, height: 110)
                    .foregroundStyle(.blue)

                Text("Student Name")
                    .font(.title.bold())

                Text("Grade 10 • Assumption College")
                    .foregroundStyle(.secondary)

                VStack(alignment: .leading, spacing: 8) {
                    Text("Interests")
                        .font(.headline)
                    Text("• Coding\n• Football\n• Reading")
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding()
                .background(.white.opacity(0.8))
                .cornerRadius(12)
            }
            .padding()
        }
    }
}

#Preview {
    ContentView()
}

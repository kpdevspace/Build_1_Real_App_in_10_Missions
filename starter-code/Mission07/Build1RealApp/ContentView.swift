import SwiftUI

struct QuoteResponse: Codable {
    let content: String
    let author: String
}

struct ContentView: View {
    @State private var quote: QuoteResponse?
    @State private var isLoading = false
    @State private var errorMessage: String?

    var body: some View {
        NavigationStack {
            VStack(spacing: 16) {
                if isLoading {
                    ProgressView("Loading...")
                } else if let quote {
                    Text("\"\(quote.content)\"")
                        .font(.headline)
                    Text("— \(quote.author)")
                        .foregroundStyle(.secondary)
                } else if let errorMessage {
                    Text(errorMessage)
                        .foregroundStyle(.red)
                } else {
                    Text("Tap button to load quote")
                        .foregroundStyle(.secondary)
                }

                Button("Load from API") {
                    Task { await fetchQuote() }
                }
                .buttonStyle(.borderedProminent)
            }
            .padding()
            .navigationTitle("Mission 07")
        }
    }

    private func fetchQuote() async {
        isLoading = true
        errorMessage = nil
        do {
            let url = URL(string: "https://api.quotable.io/random")!
            let (data, _) = try await URLSession.shared.data(from: url)
            quote = try JSONDecoder().decode(QuoteResponse.self, from: data)
        } catch {
            errorMessage = "โหลดข้อมูลไม่สำเร็จ: \(error.localizedDescription)"
        }
        isLoading = false
    }
}

#Preview {
    ContentView()
}

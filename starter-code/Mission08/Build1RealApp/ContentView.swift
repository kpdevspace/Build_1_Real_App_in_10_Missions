import SwiftUI

struct ContentView: View {
    @State private var email = ""
    @State private var password = ""
    @State private var isLoggedIn = false
    @State private var error: String?

    var body: some View {
        NavigationStack {
            if isLoggedIn {
                VStack(spacing: 16) {
                    Text("Welcome to Student Life OS")
                        .font(.title3.bold())
                    Button("Logout") {
                        isLoggedIn = false
                    }
                    .buttonStyle(.bordered)
                }
                .navigationTitle("Home")
            } else {
                VStack(spacing: 12) {
                    TextField("Email", text: $email)
                        .textFieldStyle(.roundedBorder)
                        .textInputAutocapitalization(.never)
                    SecureField("Password", text: $password)
                        .textFieldStyle(.roundedBorder)

                    if let error {
                        Text(error)
                            .foregroundStyle(.red)
                            .font(.caption)
                    }

                    Button("Login") {
                        login()
                    }
                    .buttonStyle(.borderedProminent)
                }
                .padding()
                .navigationTitle("Login")
            }
        }
    }

    private func login() {
        guard !email.isEmpty, !password.isEmpty else {
            error = "กรุณากรอกอีเมลและรหัสผ่าน"
            return
        }
        error = nil
        isLoggedIn = true
    }
}

#Preview {
    ContentView()
}

from flask import Flask, render_template, request, redirect, url_for, flash

app = Flask(__name__)

# Secret key (required for flash messages)
app.secret_key = "starlight_secret_key"

# -----------------------------
# CONFIGURATION
# -----------------------------

# Change this password to anything you want
PASSWORD = "1820"

# -----------------------------
# ROUTES
# -----------------------------

# Home Page
@app.route("/")
def home():
    return render_template("home.html")


# Password Page
@app.route("/password")
def password():
    return render_template("password.html")


# Check Password
@app.route("/check", methods=["POST"])
def check():

    entered_password = request.form.get("password")

    if entered_password == PASSWORD:
        return redirect(url_for("sorry"))

    flash("Wrong passcode ❤️ Try again.")
    return redirect(url_for("password"))


# Sorry Page
@app.route("/sorry")
def sorry():
    return render_template("sorry.html")

# Letter Page
@app.route("/letter")
def letter():
    return render_template("letter.html")


# Memories Page
@app.route("/memories")
def memories():
    return render_template("memories.html")



# Final Page
@app.route("/final")
def final():
    return render_template("final.html")

# -----------------------------
# MAIN
# -----------------------------
if __name__ == "__main__":
    app.run(debug=True)
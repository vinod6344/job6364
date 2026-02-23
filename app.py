from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def home():
    prompt_example = """You are helping configure a calm, reliable job notification experience.

- Focus on clarity over volume of notifications.
- Avoid hype or urgency language.
- Ensure every notification has a clear purpose."""
    return render_template("index.html", prompt_example=prompt_example)


if __name__ == "__main__":
    app.run(debug=True)


# =========================
# app.py
# =========================

from flask import Flask, render_template, request
import os
from PyPDF2 import PdfReader

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER


# =========================
# ANALYSIS FUNCTION
# =========================
def analyze(text):

    s = text.lower()

    result = {
        "vitamins": [],
        "proteins": [],
        "minerals": [],
        "conditions": [],
        "precautions": [],
        "score": 100
    }

    # ---------------- VITAMINS ----------------

    if "fatigue" in s or "weakness" in s:
        result["vitamins"].append(
            "Vitamin B12 Deficiency → Causes low energy, tiredness and nerve weakness"
        )

        result["proteins"].append(
            "Protein Deficiency → Causes muscle weakness and slow body recovery"
        )

        result["score"] -= 20

    if "hair loss" in s:
        result["vitamins"].append(
            "Vitamin D Deficiency → Weak hair follicles and poor growth"
        )

        result["minerals"].append(
            "Zinc Deficiency → Hair thinning and hair fall"
        )

        result["score"] -= 15

    if "dizziness" in s:
        result["minerals"].append(
            "Iron Deficiency → Low hemoglobin causing dizziness"
        )

        result["score"] -= 10

    if "poor concentration" in s:
        result["vitamins"].append(
            "Folate (Vitamin B9) Deficiency → Affects memory and focus"
        )

        result["conditions"].append(
            "Brain Fatigue → Reduced concentration and mental energy"
        )

        result["score"] -= 10

    if "stress" in s:
        result["conditions"].append(
            "Stress Overload → Affects sleep and brain function"
        )

        result["score"] -= 10

    if "sleep problem" in s:
        result["conditions"].append(
            "Sleep Deficiency → Poor brain recovery and memory"
        )

        result["score"] -= 10

    if "bone pain" in s:
        result["minerals"].append(
            "Calcium Deficiency → Weak bones and joint pain"
        )

        result["score"] -= 10

    if "cramps" in s:
        result["minerals"].append(
            "Magnesium Deficiency → Muscle cramps and spasms"
        )

        result["score"] -= 10

    if "dehydration" in s:
        result["proteins"].append(
            "Low Hydration Levels → Causes weakness and headaches"
        )

        result["score"] -= 5

    if "pale skin" in s:
        result["conditions"].append(
            "Anemia Risk → Low oxygen supply due to low iron"
        )

        result["score"] -= 15

    # ---------------- PRECAUTIONS ----------------

    result["precautions"] = [
        "Increase sunlight exposure daily",
        "Consume protein-rich foods like eggs, milk and pulses",
        "Drink 2-3 liters of water daily",
        "Maintain proper sleep cycle",
        "Reduce stress and screen time",
        "Exercise regularly for better metabolism",
        "Eat green vegetables and fruits",
        "Consult a doctor if symptoms continue"
    ]

    # ---------------- HEALTH STATUS ----------------

    if result["score"] > 80:
        result["status"] = "Healthy"

    elif result["score"] > 50:
        result["status"] = "Mild Deficiency Risk"

    else:
        result["status"] = "High Risk - Consult Doctor"

    return result


# =========================
# ROUTES
# =========================

@app.route("/")
def home():
    return render_template("home.html")


@app.route("/input")
def input_page():
    return render_template("input.html")


@app.route("/analyze", methods=["POST"])
def analyze_page():

    text = ""

    # MANUAL INPUT
    symptoms = request.form.get("symptoms", "")
    text += symptoms + " "

    # CHECKBOXES
    selected = request.form.getlist("symptom_box")
    text += " ".join(selected)

    # PDF UPLOAD
    file = request.files.get("file")

    if file and file.filename != "":

        filepath = os.path.join(
            app.config["UPLOAD_FOLDER"],
            file.filename
        )

        file.save(filepath)

        reader = PdfReader(filepath)

        for page in reader.pages:
            text += page.extract_text() or ""

    result = analyze(text)

    return render_template(
        "result.html",
        result=result
    )


if __name__ == "__main__":
    app.run(debug=True)
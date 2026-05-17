import { useState } from 'react';

export default function BrainHealthMonitoringSystem() {
  const [page, setPage] = useState('home');
  const [resultVisible, setResultVisible] = useState(false);

  const analyzeHealth = () => {
    setResultVisible(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-cyan-950 to-black text-white">
      
      {page === 'home' && (
        <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
          <div className="max-w-5xl">

            <div className="text-7xl mb-6">🧠</div>

            <h1 className="text-6xl font-extrabold text-cyan-400 mb-6 leading-tight">
              NeuroNutri Scan
            </h1>

            <h2 className="text-3xl font-semibold mb-8 text-white">
              Brain Health & Vitamin Deficiency Monitoring System
            </h2>

            <p className="text-xl text-gray-300 leading-relaxed mb-10">
              NeuroNutri Scan is an AI-inspired healthcare prototype designed
              to analyze symptoms and medical reports in order to identify
              possible vitamin deficiencies, health risks, and brain-related
              fatigue conditions.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">

              <div className="bg-white/10 backdrop-blur-lg border border-cyan-400 rounded-3xl p-6 shadow-2xl">
                <div className="text-5xl mb-4">🩺</div>

                <h3 className="text-2xl font-bold mb-3 text-cyan-300">
                  Symptom Analysis
                </h3>

                <p className="text-gray-300">
                  Enter symptoms manually for intelligent health prediction.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg border border-pink-400 rounded-3xl p-6 shadow-2xl">
                <div className="text-5xl mb-4">📄</div>

                <h3 className="text-2xl font-bold mb-3 text-pink-300">
                  Report Upload
                </h3>

                <p className="text-gray-300">
                  Upload blood test reports for simulated AI-based analysis.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg border border-green-400 rounded-3xl p-6 shadow-2xl">
                <div className="text-5xl mb-4">🤖</div>

                <h3 className="text-2xl font-bold mb-3 text-green-300">
                  Smart Suggestions
                </h3>

                <p className="text-gray-300">
                  Receive precautions, recommendations and health guidance.
                </p>
              </div>

            </div>

            <button
              onClick={() => setPage('analysis')}
              className="bg-cyan-400 hover:bg-cyan-300 text-black text-xl font-bold px-10 py-4 rounded-2xl shadow-2xl transition duration-300 hover:scale-105"
            >
              Start Health Analysis
            </button>

          </div>
        </div>
      )}

      {page === 'analysis' && (
        <div className="max-w-7xl mx-auto px-6 py-10">

          <div className="text-center mb-10">
            <h1 className="text-5xl font-bold text-cyan-400 mb-4">
              🧠 NeuroNutri Scan Dashboard
            </h1>

            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Enter symptoms or upload a medical report to analyze nutritional
              deficiencies, health conditions, and possible brain health risks.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-10">

            {/* Symptoms Section */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-cyan-400 shadow-2xl">

              <h2 className="text-3xl font-bold mb-8 text-cyan-300">
                🩺 Enter Symptoms Manually
              </h2>

              <textarea
                placeholder="Example: fatigue, weakness, dizziness..."
                className="w-full h-40 bg-black/30 border border-cyan-400 rounded-2xl p-5 text-lg text-white placeholder-gray-400 outline-none resize-none"
              ></textarea>

              <div className="grid gap-4 text-lg mt-8">

                <label className="flex items-center gap-3 bg-black/30 p-4 rounded-2xl">
                  <input type="checkbox" className="w-5 h-5" />
                  Fatigue / Weakness
                </label>

                <label className="flex items-center gap-3 bg-black/30 p-4 rounded-2xl">
                  <input type="checkbox" className="w-5 h-5" />
                  Poor Concentration
                </label>

                <label className="flex items-center gap-3 bg-black/30 p-4 rounded-2xl">
                  <input type="checkbox" className="w-5 h-5" />
                  Dizziness
                </label>

                <label className="flex items-center gap-3 bg-black/30 p-4 rounded-2xl">
                  <input type="checkbox" className="w-5 h-5" />
                  Sleep Problems
                </label>

                <label className="flex items-center gap-3 bg-black/30 p-4 rounded-2xl">
                  <input type="checkbox" className="w-5 h-5" />
                  Hair Fall
                </label>

              </div>
            </div>

            {/* Upload Section */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-pink-400 shadow-2xl">

              <h2 className="text-3xl font-bold mb-8 text-pink-300">
                📄 Upload Blood Report
              </h2>

              <div className="border-2 border-dashed border-pink-400 rounded-3xl p-12 text-center bg-black/20">

                <div className="text-7xl mb-4">📤</div>

                <p className="text-xl text-gray-300 mb-6">
                  Upload your blood test report image or PDF
                </p>

                <label className="bg-pink-400 hover:bg-pink-300 text-black font-bold px-8 py-3 rounded-2xl text-lg transition duration-300 cursor-pointer inline-block">
                  Choose File

                  <input
                    type="file"
                    accept=".pdf,image/*"
                    className="hidden"
                  />
                </label>

              </div>

              <div className="mt-8 bg-black/30 rounded-2xl p-6 border border-gray-700">

                <p className="text-green-300 text-xl font-semibold mb-3">
                  🤖 AI Medical Scanner
                </p>

                <p className="text-gray-300 leading-relaxed">
                  The system scans uploaded reports and predicts possible
                  vitamin deficiencies and health risks.
                </p>

              </div>
            </div>
          </div>

          <div className="text-center mb-12">

            <button
              onClick={analyzeHealth}
              className="bg-green-400 hover:bg-green-300 text-black text-2xl font-bold px-12 py-4 rounded-2xl shadow-2xl transition duration-300 hover:scale-105"
            >
              Analyze Health Report
            </button>

          </div>

          {resultVisible && (

            <div className="space-y-8">

              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-yellow-400 shadow-2xl">

                <h2 className="text-4xl font-bold text-yellow-300 mb-6 text-center">
                  📊 Health Analysis Result
                </h2>

                <div className="grid md:grid-cols-2 gap-6">

                  <div className="bg-black/30 rounded-2xl p-6 border border-gray-700">

                    <h3 className="text-2xl font-bold text-cyan-300 mb-4">
                      🧠 Brain Health Status
                    </h3>

                    <ul className="space-y-3 text-lg text-gray-300">
                      <li>• Moderate Brain Fatigue Detected</li>
                      <li>• Low Mental Energy</li>
                      <li>• Reduced Concentration Levels</li>
                    </ul>

                  </div>

                  <div className="bg-black/30 rounded-2xl p-6 border border-gray-700">

                    <h3 className="text-2xl font-bold text-pink-300 mb-4">
                      💊 Possible Deficiencies
                    </h3>

                    <ul className="space-y-3 text-lg text-gray-300">
                      <li>• Vitamin D Deficiency</li>
                      <li>• Vitamin B12 Deficiency</li>
                      <li>• Iron Deficiency</li>
                    </ul>

                  </div>

                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-green-400 shadow-2xl">

                <h2 className="text-3xl font-bold text-green-300 mb-6">
                  🛡 Recommendations
                </h2>

                <ul className="space-y-4 text-lg text-gray-300">
                  <li>✔ Increase sunlight exposure</li>
                  <li>✔ Improve hydration and sleep cycle</li>
                  <li>✔ Consume nutritious foods rich in vitamins</li>
                  <li>✔ Maintain regular physical activity</li>
                  <li>✔ Reduce stress and screen exposure</li>
                </ul>

              </div>

            </div>

          )}

        </div>
      )}

    </div>
  );
}
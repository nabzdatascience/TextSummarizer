

from flask import Flask, render_template, request, jsonify
from transformers import pipeline

app = Flask(__name__)

# Text summarization logic
summarizer = pipeline("summarization", model="facebook/bart-large-cnn")

@app.route('/', methods=['GET'])
def index():
    return render_template('index.html')

@app.route('/summarize', methods=['POST'])
def summarize():
    text = request.json['text']
    summary = summarizer(text, max_length=100, min_length=30, do_sample=False)[0]['summary_text']
    return jsonify({'summary': summary})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)


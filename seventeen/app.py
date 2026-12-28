from flask import Flask, render_template, url_for

app = Flask(__name__)

@app.route('/')
@app.route('/first')
def first():
    return render_template('first.html')

@app.route('/second')
def second():
    return render_template('second.html')

@app.route('/home')
def home():
    return render_template('home.html')

@app.route('/hoshi')
def hoshi():
    return render_template('hoshi.html')

@app.route('/seventeen')
def seventeen():
    return render_template('seventeen.html')

if __name__ == '__main__':
    app.run(debug=True)

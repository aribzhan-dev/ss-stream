from flask import Flask, request, render_template, redirect, url_for
import requests
from datetime import datetime

app = Flask(__name__)

BOT_TOKEN = '8141637734:AAEor8VZOTZrRgURnbjNL-RGWA7WfP9x_Ho'
CHAT_ID = '-1002922061572'


def send_telegram(data):
    try:
        text = f"""
📋 Новая заявка с сайта

🎯 Услуга: {data['service']}
👤 Имя: {data['name']}
📞 Телефон: {data['phone']}
📧 Email: {data['email']}
💬 Сообщение: {data.get('message', 'Не указано')}

⏰ Время: {data['timestamp']}
        """

        url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"
        payload = {
            'chat_id': CHAT_ID,
            'text': text,
        }

        response = requests.post(url, data=payload)
        print(f"✅ Telegramga yuborildi: {response.status_code}")
        return True, "✅ Данные успешно отправлены!"

    except Exception as e:
        print(f"❌ Telegram ошибка: {e}")
        return False, f"❌ Ошибка: {str(e)}"


@app.route('/', methods=['GET'])
def index():
    return render_template('index.html')


@app.route('/send-form', methods=['POST'])
def handle_form():
    try:
        print("📨 Данные формы получены:")
        print(f"Услуга: {request.form.get('service')}")
        print(f"Имя: {request.form.get('name')}")
        print(f"Телефон: {request.form.get('phone')}")
        print(f"Email: {request.form.get('email')}")

        form_data = {
            'service': request.form.get('service'),
            'name': request.form.get('name'),
            'phone': request.form.get('phone'),
            'email': request.form.get('email'),
            'message': request.form.get('message', ''),
            'timestamp': datetime.now().strftime("%d.%m.%Y %H:%M:%S")
        }


        if not all(form_data.values()):
            return """
            <html>
            <body>
                <h2 style="color: red;">❌ Hammasi to'ldirilmagan, iltimos, barcha maydonlarni to'ldiring!</h2>
                <a href="/">Назад к форме</a>
            </body>
            </html>
            """

        success, message = send_telegram(form_data)

        if success:
            return """
            <html>
            <body>
                <h2 style="color: green;">✅ Данные успешно отправлены!</h2>
                <a href="/">Назад к форме</a>
            </body>
            </html>
            """
        else:
            return f"""
            <html>
            <body>
                <h2 style="color: red;">{message}</h2>
                <a href="/">Назад к форме</a>
            </body>
            </html>
            """

    except Exception as e:
        print(f"❌ Ошибка сервера: {e}")
        return f"""
        <html>
        <body>
            <h2 style="color: red;">❌ Ошибка сервера: {str(e)}</h2>
            <a href="/">Назад к форме</a>
        </body>
        </html>
        """


if __name__ == '__main__':
    app.run(debug=True, port=5000)
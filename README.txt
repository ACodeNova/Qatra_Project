QATRA | Smart Home Water Leak Location

A responsive bilingual water monitoring dashboard with a Bluetooth Low Energy connection interface.

FILES
- index.html: website structure
- style.css: responsive design
- script.js: calculations, chart, history, language toggle, leak demo and BLE connection

OPEN
Extract the ZIP and open index.html. For live Bluetooth connection, publish the site over HTTPS (GitHub Pages is suitable) and use a supported browser such as Chrome on Android or desktop.

LIVE DETECTOR CONNECTION
The website uses Bluetooth Low Energy with the Nordic UART Service (NUS):
- Service UUID: 6e400001-b5a3-f393-e0a9-e50e24dcca9e
- TX characteristic (device -> website notifications): 6e400003-b5a3-f393-e0a9-e50e24dcca9e
- Send one JSON object per line, ending with a newline character.

Example sensor message:
{"sensor":"B","zone":"kitchen","leak":true,"flow":1.8}

Supported zones:
A = main inlet / entry
B = kitchen
C = bathroom
D = water heater

Normal example:
{"sensor":"C","zone":"bathroom","leak":false,"flow":0.0}

IMPORTANT HARDWARE REQUIREMENT
The website connection is implemented, but it will only connect to a detector whose firmware exposes the Nordic UART Service and sends the JSON format above. A real localization system needs multiple sensors or a validated location method, each mapped to a pipe zone. The website does not magically identify a damaged pipe from one generic sensor. The demo button is only a presentation simulation.

Bluetooth Web API support varies by browser. Chrome on Android and desktop is generally suitable over HTTPS. iOS browsers do not currently provide the same Web Bluetooth support. For iPhone, use a companion app or a server-based bridge.

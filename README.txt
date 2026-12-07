QATRA | قطرة
==============================

A school project for tracking water consumption using readings entered manually
from a handmade measuring model. No sensors, electronics, or internet connection
are required for the core website.

HOW TO RUN
----------
1. Extract the ZIP folder.
2. Open the Qatra_Project folder.
3. Double-click index.html to open it in Chrome or Edge.
4. Add a date, a water amount in litres, and the activity.
5. Switch between Arabic and English using the button in the top-right corner.

FILES
-----
index.html  - Page structure and content.
style.css   - Full visual design and responsive layout.
script.js   - Translation, calculations, chart, history, and local storage.

WHAT IT CALCULATES
------------------
- Total amount entered for the current date.
- Average of the recorded daily totals within the last seven days.
- A 30-day estimate based on that average.
- A potential saving estimate equal to 10% of the 30-day estimate.
- Whether today's recorded total is above or within the adjustable target.

IMPORTANT NOTES
---------------
- The website does not detect leaks. A high reading is only a reason to review
  the measurement and investigate possible causes.
- The website does not read a physical tool automatically yet. Measurements
  are entered manually. A later version can be adapted to a specific model.
- Data is stored in this browser on this device using localStorage.
- Clearing browser site data may remove saved readings.
- The chart needs at least two different dates to draw a trend line.
- The monthly estimate is an estimate, not a bill or a guaranteed prediction.

SUGGESTED DEMONSTRATION
-----------------------
Measure a known amount of water using your handmade model, enter the amount,
then repeat on another date or for another activity. Compare the readings and
explain how changing an activity can change water use.

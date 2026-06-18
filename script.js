// Task 1 & 2
const getSleepHours = (day) => {
  switch(day.toLowerCase()) {
    case 'monday':
      return Number(document.getElementById('monday').value);
    case 'tuesday':
      return Number(document.getElementById('tuesday').value);
    case 'wednesday':
      return Number(document.getElementById('wednesday').value);
    case 'thursday':
      return Number(document.getElementById('thursday').value);
    case 'friday':
      return Number(document.getElementById('friday').value);
    case 'saturday':
      return Number(document.getElementById('saturday').value);
    case 'sunday':
      return Number(document.getElementById('sunday').value);
    default:
      return 0;
  }
};

// Task 4 & 5
const getActualSleepHours = () =>
  getSleepHours('monday') +
  getSleepHours('tuesday') +
  getSleepHours('wednesday') +
  getSleepHours('thursday') +
  getSleepHours('friday') +
  getSleepHours('saturday') +
  getSleepHours('sunday');

// Task 6 & 12
const getIdealSleepHours = (idealHours) =>
  idealHours * 7;

// Task 8-11
function calculateSleepDebt() {

  const actualSleepHours =
    getActualSleepHours();

  const idealSleepHours =
    getIdealSleepHours(
      Number(document.getElementById('idealSleep').value)
    );

  let message = "";

  if (actualSleepHours === idealSleepHours) {
    message =
      "🎉 Perfect! You got the ideal amount of sleep.";
  }
  else if (actualSleepHours > idealSleepHours) {

    const extra =
      actualSleepHours - idealSleepHours;

    message =
      `😎 Great! You got ${extra} extra hour(s) of sleep.`;
  }
  else {

    const debt =
      idealSleepHours - actualSleepHours;

    message =
      `😴 You have a sleep debt of ${debt} hour(s). Get some rest!`;
  }

  document.getElementById('actual').innerHTML =
    `<strong>Actual Sleep:</strong> ${actualSleepHours} hours`;

  document.getElementById('ideal').innerHTML =
    `<strong>Ideal Sleep:</strong> ${idealSleepHours} hours`;

  document.getElementById('status').innerHTML =
    message;
}
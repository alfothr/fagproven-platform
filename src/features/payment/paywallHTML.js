export function paywallDialog() {
  return `
<dialog id="pay">
  <h3>Pay in USDT (TRC20)</h3>
  <div id="messageForUser">Thank you for considering to support this project.❤️</br>
  Your contribution means a lot to me. It shows that people see value in this project and find it helpful in preparing for their exams.
  I'm suggesting cryptocurrency as a donation method because people using this application come from all around the world.</br>
  Please don't refresh/leave this page during the transfer operation. Operation will be processed and PIN showed after transaction is detected by script.
  It usually takes around 3 mins for transaction to be detected. A minimum amount of $1 is required for the script to work properly.
  If there are any problems don't hesitate to take contact with me :)
  <a href="https://www.youtube.com/watch?v=6mCVqnJgKHs">Video from YouTube showing how to send crypto using Binance.</a></br>
  Merry Cristmas and Happy New 2027 Year! 🤗</br>
  <b>Important: Choose only USDT TRC20 network for the transaction.</b>
  </div></br>
  <b><p id="payment-status" style="display: none">Waiting for payment...</p></b>
  <input type="number" id="pay-input" required="true" min="2" placeholder="Enter the amount in USD$"></input>
  <p id="paymentWill"><b>You are willing to contribute: <span id="paymentAmoutMessage">0</span>$</b></p>
  <input id="paymentWallet" style ="display: none; width: 80%; height: 1.5rem" type="text" value="TYAJwnpH72EvHYhfBLk4jfYrfb5a9ksXsT" readonly onclick="this.select();">
  <div class="buttons-payment">
    <button commandfor="pay" id="paySubmit">
      Next
    </button>
    <button commandfor="pay" command="close">
      Close
    </button>
  </div>
</dialog>`;
}

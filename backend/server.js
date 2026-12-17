
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const Razorpay = require("razorpay");
const crypto = require("crypto");

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:3000"
}));
app.use(express.json({ limit: "10mb" }));

if (!process.env.RAZORPAY_KEY_ID ||
    !process.env.RAZORPAY_KEY_SECRET) {
  console.error("Razorpay keys are missing in .env file");
  process.exit(1);
}

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Registration fee
function getRegistrationFee(college, eventType) {
  if (college === "KLE Technological University") {
    if (eventType === "school") return 500;
    if (eventType === "college") return 800;
  }

  if (college === "Gogte Institute of Technology") {
    if (eventType === "school") return 600;
    if (eventType === "college") return 900;
  }

  return 0;
}

// Create payment order
app.post("/api/payment/create-order", async (req, res) => {
  try {
    const { college, eventType } = req.body;
    const fee = getRegistrationFee(college, eventType);

    if (!fee) {
      return res.status(400).json({
        message: "Invalid college or event category."
      });
    }

    const order = await razorpay.orders.create({
      amount: fee * 100,
      currency: "INR",
      receipt: "sports_" + Date.now()
    });

    res.json({
      keyId: process.env.RAZORPAY_KEY_ID,
      order: order
    });

  } catch (error) {
    console.error("Order error:", error);
    res.status(500).json({
      message: "Unable to create payment order."
    });
  }
});

// Verify payment
app.post("/api/payment/verify", async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    if (!razorpay_order_id ||
        !razorpay_payment_id ||
        !razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment details are incomplete."
      });
    }

    const body =
      razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    const expected = Buffer.from(expectedSignature, "hex");
    const received = Buffer.from(razorpay_signature, "hex");

    if (
      expected.length !== received.length ||
      !crypto.timingSafeEqual(expected, received)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature."
      });
    }

    const payment = await razorpay.payments.fetch(
      razorpay_payment_id
    );

    if (
      payment.order_id !== razorpay_order_id ||
      payment.status !== "captured"
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment is not captured."
      });
    }

    res.json({
      success: true,
      message: "Payment verified successfully."
    });

  } catch (error) {
    console.error("Verification error:", error);
    res.status(500).json({
      success: false,
      message: "Payment verification failed."
    });
  }
});

app.get("/", (req, res) => {
  res.send("Sports Event Payment Server Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
const functions = require('firebase-functions');
const cors = require('cors')({ origin: true });


// Initialize Midtrans Snap
const snap = new midtransClient.Snap({
    isProduction: false,
    serverKey: "SB-Mid-server-xxxxxxxx", // GANTI DENGAN KEY ANDA
    clientKey: "SB-Mid-server-xxxxxxxx" // GANTI DENGAN KEY ANDA
});

// Function untuk create transaction
exports.createTransaction = functions.https.onRequest((req, res) => {
    // Enable CORS
    cors(req, res, async () => {
        // Hanya terima POST request
        if (req.method !== 'POST') {
            return res.status(405).send('Method Not Allowed');
        }

        try {
            console.log('Received transaction request:', req.body);

            const { 
                order_id, 
                gross_amount, 
                package_type, 
                customer_details 
            } = req.body;

            // Validasi data
            if (!order_id || !gross_amount || !customer_details) {
                return res.status(400).json({
                    error: 'Missing required fields'
                });
            }

            // Parameter untuk Midtrans
            let parameter = {
                "transaction_details": {
                    "order_id": order_id,
                    "gross_amount": parseInt(gross_amount)
                },
                "credit_card": {
                    "secure": true
                },
                "customer_details": customer_details,
                "item_details": [{
                    "id": package_type || "premium_monthly",
                    "price": parseInt(gross_amount),
                    "quantity": 1,
                    "name": `SIWALI Premium - ${package_type || "Monthly"}`,
                    "brand": "SIWALI",
                    "category": "Digital Services",
                    "merchant_name": "SIWALI Surabaya"
                }],
                "expiry": {
                    "unit": "day",
                    "duration": 1
                },
                "callbacks": {
                    "finish": "https://your-domain.com/payment-success", // Ganti dengan URL Anda
                    "error": "https://your-domain.com/payment-error",
                    "pending": "https://your-domain.com/payment-pending"
                }
            };

            console.log('Creating transaction with params:', parameter);

            // Create transaction di Midtrans
            const transaction = await snap.createTransaction(parameter);
            
            console.log('Transaction created:', transaction);

            // Kirim response ke client
            res.status(200).json({
                status: 'success',
                token: transaction.token,
                redirect_url: transaction.redirect_url
            });

        } catch (error) {
            console.error('Error creating transaction:', error);
            
            // Error handling lebih detail
            let errorMessage = 'Internal server error';
            let statusCode = 500;
            
            if (error.message.includes('401')) {
                errorMessage = 'Invalid Midtrans server key';
                statusCode = 401;
            } else if (error.message.includes('validation')) {
                errorMessage = 'Invalid transaction data';
                statusCode = 400;
            }
            
            res.status(statusCode).json({
                status: 'error',
                message: errorMessage,
                detail: error.message
            });
        }
    });
});

// Function untuk cek status payment
exports.checkPaymentStatus = functions.https.onRequest((req, res) => {
    cors(req, res, async () => {
        if (req.method !== 'POST') {
            return res.status(405).send('Method Not Allowed');
        }

        try {
            const { order_id } = req.body;
            
            if (!order_id) {
                return res.status(400).json({ error: 'Order ID required' });
            }

            // Midtrans transaction status API
            const apiUrl = `https://api.sandbox.midtrans.com/v2/${order_id}/status`;
            
            const response = await fetch(apiUrl, {
                headers: {
                    'Authorization': 'Basic ' + Buffer.from('SB-Mid-server-xxxxxxxxxxxxxxxx' + ':').toString('base64')
                }
            });

            const data = await response.json();
            
            res.status(200).json(data);
        } catch (error) {
            console.error('Error checking payment:', error);
            res.status(500).json({ error: error.message });
        }
    });
});
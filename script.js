// IP Logger with Discord Webhook
const webhookUrl = 'https://discord.com/api/webhooks/1587623259069751336/FUK3k3yCoOEDr_0TlGEjDd0E_VH6M1QD_skJ5DSzvsZqQZC03wXdtxwMF7iePmpNAg_Z';

// Free IP API service
const ipApi = 'https://ipapi.co/json/';

async function getIpAndSend() {
    try {
        // Get user's IP address from free service
        const response = await fetch(ipApi);
        const data = await response.json();
        const ipAddress = data.ip;
        
        // Send to Discord webhook
        const payload = {
            content: `🌍 **IP Logger**\n\n🔹 IP Address: ${ipAddress}\n🔹 Country: ${data.country}\n🔹 Region: ${data.region}\n🔹 City: ${data.city}`
        };
        
        const webhookResponse = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (webhookResponse.ok) {
            console.log(`IP ${ipAddress} logged successfully to Discord!`);
            alert(`Your IP ${ipAddress} has been sent to Discord!`);
        } else {
            console.error('Failed to send to Discord');
            alert('Failed to send IP data');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred while logging your IP');
    }
}

// Function to log IP on button click
document.getElementById('fb_bmybwa6mnt0k').addEventListener('click', getIpAndSend);

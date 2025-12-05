const apiKey = "ydjLw68lEZSbZn3zHye31nEGzxjVyZmbky9EA5LS";

async function testQuizApi() {
    try {
        const response = await fetch('https://quizapi.io/api/v1/questions?limit=5', {
            headers: {
                'X-Api-Key': apiKey,
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log(JSON.stringify(data, null, 2));
    } catch (error) {
        console.error("Error:", error);
    }
}

testQuizApi();

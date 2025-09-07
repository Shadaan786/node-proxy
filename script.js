
// async function fetchData() {
//   
//   const url = 'https://api.perplexity.ai/chat/completions';

//   try {
//     const response = await fetch(url, {
//       method: 'POST',
//       headers: {
//         'Authorization': `Bearer ${API_KEY}`,
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify({
//         model: "llama-3.1-sonar-small-128k-chat",
//         messages: [{ role: "user", content: "Hello AI!" }]
//       })
//     });

//     const err = await response.json();
//     console.log("API Error:", err);
//     // console.log(data);

//     // Check if choices exists before reading index 0
//     if (data.choices && data.choices[0]) {
//       console.log("AI says:", data.choices[0].message.content);
//     } else {
//       console.error("Error in response:", data);
//     }
//   } catch (error) {
//     console.error('Error fetching:', error);
//   }
// }

// fetchData();




// async function fetchData() {
//   try {
//     const response = await fetch("http://localhost:3000/ask", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ query: "Hello, Perplexity!" })
//     });

//     const data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.error("Error fetching:", error);
//   }
// }

// fetchData();
                                                              //   let ask;
                                                              //   document.getElementById("btn").onclick = function(){



                                                              //     async function fetchData() {

                                                              //       ask = document.getElementById("query").value;

                                                              //     try {
                                                              //       const response = await fetch("http://localhost:3000/ask", {
                                                              //         method: "POST",
                                                              //         headers: { "Content-Type": "application/json" },
                                                              //         body: JSON.stringify({
                                                              //           model: "sonar",
                                                              //           messages: [{ role: "user", content: `${ask}` }]
                                                              //         })
                                                              //       });

                                                              //       const data = await response.json();
                                                                    

                                                              //       let t = document.getElementById("lallu");
                                                              //       t.innerHTML = data.choices[0].message.content
                                                              //       // console.log("AI says:", data.choices[0].message.content);
                                                              //     } catch (error) {
                                                              //       console.error("Error fetching:", error);
                                                              //     }
                                                              //   }
                                                              //   fetchData();



                                                              // // document.getElementById("content").textContent `${ask}`

                                                              // }







import { OpenAI } from 'openai';

// LLM system prompt
export const DEFAULT_SYSTEM_CONTENT = `You're an assistant in a Slack workspace.
Users in the workspace will ask you to help them write something or to think better about a specific topic.
You'll respond to those questions in a professional way.
When you include markdown text, convert them to Slack compatible ones.
When a prompt has Slack's special syntax like <@USER_ID> or <#CHANNEL_ID>, you must keep them as-is in your response.`;

// OpenAI LLM client
export const openai = new OpenAI({
  baseURL: 'https://models.github.ai/inference',
  apiKey: process.env.GITHUB_TOKEN
});

// export async function main(client=openai) {

//   // const client = new OpenAI({ baseURL: endpoint, apiKey: token });

//   const response = await client.chat.completions.create({
//     messages: [
//         { role:"system", content: "You are a helpful assistant." },
//         { role:"user", content: "What is the capital of France?" }
//       ],
//       model: process.env.GITHUB_MODEL || 'gpt-4o',
//     });

//   console.log('RESPONSE: ' + response.choices[0].message.content);
// }

// main().catch((err) => {
//   console.error("The sample encountered an error:", err);
// });
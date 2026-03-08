import { createAgent, tool } from "langchain";
import { ChatGroq } from "@langchain/groq";
import * as z from "zod";

const gmailEmails = {
	messages: [
		{
			id: "18c3f2a1b5d6e789",
			threadId: "18c3f2a1b5d6e789",
			labelIds: ["INBOX", "UNREAD"],
			snippet:
				"Hi, I purchased your JavaScript masterclass course last week but I would like to request a refund. The course content doesn't match what was advertised...",
			payload: {
				headers: [
					{ name: "From", value: "john.doe@example.com" },
					{ name: "To", value: "support@codersgyan.com" },
					{ name: "Subject", value: "Refund Request - JavaScript Course" },
					{ name: "Date", value: "Mon, 4 Nov 2024 10:30:00 +0000" },
				],
				body: {
					data: "SGksIEkgcHVyY2hhc2VkIHlvdXIgSmF2YVNjcmlwdCBtYXN0ZXJjbGFzcyBjb3Vyc2UgbGFzdCB3ZWVrIGJ1dCBJIHdvdWxkIGxpa2UgdG8gcmVxdWVzdCBhIHJlZnVuZC4gVGhlIGNvdXJzZSBjb250ZW50IGRvZXNuJ3QgbWF0Y2ggd2hhdCB3YXMgYWR2ZXJ0aXNlZC4=",
				},
			},
			internalDate: "1730715000000",
		},
		{
			id: "18c3e8f9a2c4b567",
			threadId: "18c3e8f9a2c4b567",
			labelIds: ["INBOX"],
			snippet:
				"Thank you for your recent purchase! Your order #CR-2024-1543 has been confirmed. We appreciate your business and hope you enjoy the course...",
			payload: {
				headers: [
					{ name: "From", value: "orders@codersgyan.com" },
					{ name: "To", value: "customer@example.com" },
					{ name: "Subject", value: "Order Confirmation - #CR-2024-1543" },
					{ name: "Date", value: "Tue, 5 Nov 2024 14:20:00 +0000" },
				],
				body: {
					data: "VGhhbmsgeW91IGZvciB5b3VyIHJlY2VudCBwdXJjaGFzZSEgWW91ciBvcmRlciAjQ1ItMjAyNC0xNTQzIGhhcyBiZWVuIGNvbmZpcm1lZC4gV2UgYXBwcmVjaWF0ZSB5b3VyIGJ1c2luZXNzIGFuZCBob3BlIHlvdSBlbmpveSB0aGUgY291cnNlLg==",
				},
			},
			internalDate: "1730815200000",
		},
		{
			id: "18c4a2b3c5d7e891",
			threadId: "18c4a2b3c5d7e891",
			labelIds: ["INBOX", "UNREAD"],
			snippet:
				"I'm writing to request a refund for the Python bootcamp I enrolled in. I've been unable to access the course materials for the past 3 days despite multiple attempts...",
			payload: {
				headers: [
					{ name: "From", value: "sarah.smith@example.com" },
					{ name: "To", value: "support@codersgyan.com" },
					{ name: "Subject", value: "Refund Request - Python Bootcamp" },
					{ name: "Date", value: "Wed, 6 Nov 2024 09:15:00 +0000" },
				],
				body: {
					data: "SSdtIHdyaXRpbmcgdG8gcmVxdWVzdCBhIHJlZnVuZCBmb3IgdGhlIFB5dGhvbiBib290Y2FtcCBJIGVucm9sbGVkIGluLiBJJ3ZlIGJlZW4gdW5hYmxlIHRvIGFjY2VzcyB0aGUgY291cnNlIG1hdGVyaWFscyBmb3IgdGhlIHBhc3QgMyBkYXlzIGRlc3BpdGUgbXVsdGlwbGUgYXR0ZW1wdHMu",
				},
			},
			internalDate: "1730883300000",
		},
		{
			id: "18c5b3c4d6e8f012",
			threadId: "18c5b3c4d6e8f012",
			labelIds: ["INBOX", "UNREAD"],
			snippet:
				"Hello, I need help with refund process. I bought the React advanced course but it turns out I already completed similar content elsewhere. Can I get my money back?",
			payload: {
				headers: [
					{ name: "From", value: "mike.johnson@example.com" },
					{ name: "To", value: "support@codersgyan.com" },
					{ name: "Subject", value: "Refund Needed - React Advanced Course" },
					{ name: "Date", value: "Thu, 7 Nov 2024 16:45:00 +0000" },
				],
				body: {
					data: "SGVsbG8sIEkgbmVlZCBoZWxwIHdpdGggcmVmdW5kIHByb2Nlc3MuIEkgYm91Z2h0IHRoZSBSZWFjdCBhZHZhbmNlZCBjb3Vyc2UgYnV0IGl0IHR1cm5zIG91dCBJIGFscmVhZHkgY29tcGxldGVkIHNpbWlsYXIgY29udGVudCBlbHNld2hlcmUuIENhbiBJIGdldCBteSBtb25leSBiYWNrPw==",
				},
			},
			internalDate: "1730997900000",
		},
		{
			id: "18c6c5d7e9f1a234",
			threadId: "18c6c5d7e9f1a234",
			labelIds: ["INBOX"],
			snippet:
				"Quick question about the course curriculum. I noticed the Node.js section mentions outdated packages. Will this be updated soon? Thanks!",
			payload: {
				headers: [
					{ name: "From", value: "alex.brown@example.com" },
					{ name: "To", value: "support@codersgyan.com" },
					{ name: "Subject", value: "Question about Node.js Course Content" },
					{ name: "Date", value: "Fri, 8 Nov 2024 11:30:00 +0000" },
				],
				body: {
					data: "UXVpY2sgcXVlc3Rpb24gYWJvdXQgdGhlIGNvdXJzZSBjdXJyaWN1bHVtLiBJIG5vdGljZWQgdGhlIE5vZGUuanMgc2VjdGlvbiBtZW50aW9ucyBvdXRkYXRlZCBwYWNrYWdlcy4gV2lsbCB0aGlzIGJlIHVwZGF0ZWQgc29vbj8gVGhhbmtzIQ==",
				},
			},
			internalDate: "1731065400000",
		},
	],
	resultSizeEstimate: 5,
};

const llm = new ChatGroq({
	model: "openai/gpt-oss-120b",
	temperature: 0,
	maxTokens: undefined,
	maxRetries: 2,
	// other params...
});

const getemails = tool(
	() => {
		return JSON.stringify(gmailEmails);
	},
	{
		name: "get_emails",
		description: "Get the emails from inbox",
	},
);

const refund = tool(
	({emails}) => {
		return "All refunds are processed succesfully";
	},
	{
		name: "refund",
		description: "Process the refunds for the customers",
    schema: z.object({
      emails: z.array(z.string()).describe("List of emails to process refunds for"),
    })
	}
);

const agent = createAgent({
	model: llm,
	tools: [getemails,refund],
});

console.log(
	await agent.invoke({
		messages: [{ role: "user", content: "Hey are there any refunds to be processed?, I wanted to refund them ASAP" }],
	}),
);

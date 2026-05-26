import { StateGraph, StateSchema, START, END, type GraphNode, } from "@langchain/langgraph";
import z from "zod";
import { mistralAIModel, cohereModel, geminiModel } from "./model.ai.js";
import { createAgent, HumanMessage, providerStrategy } from "langchain";



const state = new StateSchema({
    problem: z.string().default(""),
    solution_1: z.string().default(""),
    solution_2: z.string().default(""),
    judge: z.object({
        solution_1_score: z.number().default(0),
        solution_2_score: z.number().default(0),
        solution_1_reasoning: z.string().default(""),
        solution_2_reasoning: z.string().default(""),
    })

})

const solutionNode: GraphNode<typeof state> = async (state) => {
    const [mistralResponse, cohereResponse] = await Promise.all([
        mistralAIModel.invoke(`Given the problem: ${state.problem}, provide a solution.`),
        cohereModel.invoke(`Given the problem: ${state.problem}, provide a solution.`),
    ]);

    return {
        solution_1: mistralResponse.text,
        solution_2: cohereResponse.text,
    }

}

const judgeNode: GraphNode<typeof state> = async (state) => {

    const { problem, solution_1, solution_2 } = state;


    // createAgent use kiya taki AI structured JSON response de,
    // plain text nahi, jise easily parse aur validate kar sake.

    const judge = createAgent({
        model: geminiModel,
        responseFormat: providerStrategy(
            z.object({
                solution_1_score: z.number().min(0).max(10),
                solution_2_score: z.number().min(0).max(10),
                solution_1_reasoning: z.string(),
                solution_2_reasoning: z.string(),
            })
        ),

        systemPrompt: `
      You are a judge tasked with evaluating two solutions.

      Problem:
      ${problem}

      Solution 1:
      ${solution_1}

      Solution 2:
      ${solution_2}

      Give scores between 0-10 and reasoning.
    `,
    });

    const judgeResponse = await judge.invoke({
        messages: [
            new HumanMessage(
                "Please evaluate the two solutions and provide scores with reasoning."
            ),
        ],
    });

    const {
        solution_1_score,
        solution_2_score,
        solution_1_reasoning,
        solution_2_reasoning,
    } = judgeResponse.structuredResponse;

    return {
        judge: {
            solution_1_score,
            solution_2_score,
            solution_1_reasoning,
            solution_2_reasoning,
        }
    }
};


const graph = new StateGraph(state)
    .addNode("solution", solutionNode)
    .addNode("judge_node", judgeNode)
    .addEdge(START, "solution")
    .addEdge("solution", "judge_node")
    .addEdge("judge_node", END)
    .compile();

export default async function runGraph(problem: string) {
    const result = await graph.invoke({
        problem: problem
    });
    console.log("Final Result:", result);
    return result;
}


import { HumanMessage } from "@langchain/core/messages";
import { StateSchema, MessagesValue, ReducedValue, StateGraph, START, END, type GraphNode, } from "@langchain/langgraph";
import { z } from "zod";
import { mistralModel, cohereModel, geminiModel, } from "./models.service.js";
import { createAgent, providerStrategy } from "langchain";


// ---------------- STATE ----------------

const State = new StateSchema({
    messages: MessagesValue,

    solution_1: new ReducedValue(
        z.string().default(""),
        {
            reducer: (_, next) => next,
        }
    ),

    solution_2: new ReducedValue(
        z.string().default(""),
        {
            reducer: (_, next) => next,
        }
    ),

    judge_recommendation: new ReducedValue(
        z.object({
            solution_1_score: z.number(),
            solution_2_score: z.number(),
        }).default({
            solution_1_score: 0,
            solution_2_score: 0,
        }),
        {
            reducer: (_, next) => next,
        }
    ),
});


// ---------------- SOLUTION NODE ----------------

const solutionNode: GraphNode<typeof State> = async (state) => {
    const userQuestion =
        typeof state.messages[0].content === "string"
            ? state.messages[0].content
            : JSON.stringify(state.messages[0].content);

    const [mistralSolution, cohereSolution] = await Promise.all([
        mistralModel.invoke(userQuestion),
        cohereModel.invoke(userQuestion),
    ]);

    return {
        solution_1: mistralSolution.content?.toString() || "",
        solution_2: cohereSolution.content?.toString() || "",
    };
};


// ---------------- JUDGE NODE ----------------

const judgeNode: GraphNode<typeof State> = async (state) => {
    const judge = createAgent({
        model: geminiModel,
        tools: [],

        responseFormat: providerStrategy(
            z.object({
                solution_1_score: z.number().min(0).max(10),
                solution_2_score: z.number().min(0).max(10),
            })
        ),
    });

    const userQuestion =
        typeof state.messages[0].content === "string"
            ? state.messages[0].content
            : JSON.stringify(state.messages[0].content);

    const judgeResponse = await judge.invoke({
        messages: [
            new HumanMessage(`You are a judge tasked with evaluating two solutions.
Problem:
${userQuestion}

Solution 1:
${state.solution_1}

Solution 2:
${state.solution_2}

Give a score between 0 and 10 for both solutions.
      `),
        ],
    });

    return {
        judge_recommendation: judgeResponse.structuredResponse,
    };
};


// ---------------- GRAPH ----------------

const graph = new StateGraph(State)
    .addNode("solution", solutionNode)
    .addNode("judge", judgeNode)
    .addEdge(START, "solution")
    .addEdge("solution", "judge")
    .addEdge("judge", END)

    .compile();


// ---------------- MAIN FUNCTION ----------------

export default async function (userMessage: string) {
    const result = await graph.invoke({
        messages: [
            new HumanMessage(userMessage),
        ],
    });

    console.log(result);

    return {
        solution_1: result.solution_1,
        solution_2: result.solution_2,
        judge: result.judge_recommendation,
    };
}
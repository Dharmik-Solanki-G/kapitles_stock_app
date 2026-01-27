import {serve} from "inngest/next";
import {inngest} from "@/lib/inngest/clint";
import {sendSignUpEmail} from "@/lib/inngest/function";

export const { GET, POST, PUT } = serve({
    client: inngest,
    functions:[sendSignUpEmail],
})

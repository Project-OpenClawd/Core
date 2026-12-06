import type { Block } from "../../contract/src/block.js";
import type { MessageStreamEvent } from "../../contract/src/events.js";

export async function accumulate(events: AsyncIterable<MessageStreamEvent>, onText?: (text: string) => void): Promise<{ blocks: Block[], stopReason: string | null} >
{
    let stopReason = null;
    const blocks = new Map<number, Block>();
    for await(const event of events)
    {
        switch(event.type)
        {
            case "content_block_start":
                blocks.set(event, content_block start)
        }
    }
}
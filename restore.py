import json

log_file = "/home/jeeva/.gemini/antigravity/brain/045f73ba-3a1d-46b1-b773-6f2071f66fba/.system_generated/logs/transcript_full.jsonl"
with open(log_file, "r") as f:
    for line in f:
        data = json.loads(line)
        if "tool_calls" in data:
            for tc in data["tool_calls"]:
                # Print just to see what tools were called
                name = tc.get("name")
                if name in ["replace_file_content", "multi_replace_file_content", "write_to_file"]:
                    args = tc.get("args", {})
                    target = args.get("TargetFile", "")
                    print(f"{data['step_index']}: {name} on {target}")

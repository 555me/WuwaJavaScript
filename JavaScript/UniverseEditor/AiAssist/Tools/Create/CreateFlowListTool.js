"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CreateFlowListTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
class CreateFlowListTool
{
    constructor(t, e, s)
    {
        this.AvS = t;
        this.UvS = e;
        this.xvS = s;
        this.Definition = {
            Name: "create_flow_list",
            Description: "创建一个新的 FlowList 文件并返回其根对象信息。",
            Category: "create",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Path:
                    {
                        Type: "string",
                        Description: "目标 FlowList Json 文件绝对路径"
                    }
                },
                Required: ["Path"]
            },
            Returns:
            {
                Type: "object",
                Description: "创建结果 { Uid, FlowListId, Path, DisplayName, Validation }"
            }
        }
    }
    Execute(t, e)
    {
        t = "string" == typeof t.Path ? t.Path.trim() : "";
        if (!t) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "Path 不能为空"
            }
        };
        try
        {
            var s = this.AvS.CreateFlowList(t);
            i = (0, AiToolUtils_1.validateObjectAfterChange)(s.Uid; this.UvS; this.xvS);
            return {
                Success: !0,
                Data:
                {
                    Uid: s.Uid,
                    FlowListId: s.FlowList.Id,
                    Path: t,
                    DisplayName: this.UvS.GetDisplayName(s.Uid),
                    FilePath: this.UvS.GetFilePath(s.Uid),
                    Validation: i
                },
                Metadata:
                {
                    ExecutionTimeMs: 0,
                    AffectedObjects: [s.Uid]
                }
            }
        }
        catch (t)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "CREATE_FAILED",
                    Message: t instanceof Error ? t.message : "创建 FlowList 失败"
                }
            }
        }
    }
}
exports.CreateFlowListTool = CreateFlowListTool;
//# sourceMappingURL=CreateFlowListTool.js.map

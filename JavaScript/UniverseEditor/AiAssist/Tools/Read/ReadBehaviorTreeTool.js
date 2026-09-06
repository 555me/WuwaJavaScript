"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ReadBehaviorTreeTool = void 0;
class ReadBehaviorTreeTool
{
    constructor(e, r)
    {
        this.znS = e;
        this.hsS = r;
        this.Definition = {
            Name: "read_behavior_tree",
            Description: "读取对象行为树",
            Category: "read",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "对象 UID"
                    }
                },
                Required: ["Uid"]
            },
            Returns:
            {
                Type: "object",
                Description: "行为树数据"
            }
        }
    }
    Execute(e)
    {
        var r = String(e.Uid ?? "");
        t = this.hsS.GetTree(r);
        return t ?
        {
            Success: !0,
            Data:
            {
                Uid: r,
                ObjectType: this.znS.GetObjectType(r),
                Vars: t.Vars,
                Root: this.hsS.SerializeToView(t.Root, e.IncludeActions),
                NodeCount: this.hsS.GetNodeCount(t.Root)
            }
        } :
        {
            Success: !1,
            Error:
            {
                Code: "NO_BEHAVIOR_TREE",
                Message: `对象 ${r} 没有行为树`
            }
        }
    }
}
exports.ReadBehaviorTreeTool = ReadBehaviorTreeTool;
//# sourceMappingURL=ReadBehaviorTreeTool.js.map

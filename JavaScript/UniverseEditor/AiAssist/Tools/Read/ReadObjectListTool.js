"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ReadObjectListTool = void 0;
class ReadObjectListTool
{
    constructor(e)
    {
        this.znS = e;
        this.Definition = {
            Name: "read_object_list",
            Description: "读取指定类型对象列表",
            Category: "read",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    ObjectType:
                    {
                        Type: "string",
                        Description: "对象类型"
                    }
                },
                Required: ["ObjectType"]
            },
            Returns:
            {
                Type: "object",
                Description: "对象列表"
            }
        }
    }
    Execute(e)
    {
        var t = String(e.ObjectType ?? "");
        t = this.znS.ListObjects(t, e.LevelId);
        return {
            Success: !0,
            Data:
            {
                Items: t,
                TotalCount: t.length
            }
        }
    }
}
exports.ReadObjectListTool = ReadObjectListTool;
//# sourceMappingURL=ReadObjectListTool.js.map

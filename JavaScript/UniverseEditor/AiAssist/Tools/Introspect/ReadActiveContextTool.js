"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ReadActiveContextTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
class ReadActiveContextTool
{
    constructor(e, t)
    {
        this.KgS = e;
        this.XgS = t;
        this.Definition = {
            Name: "read_active_context",
            Description: "一次性返回当前工具上下文 primary 对象的关键信息和可用于 create_entity 的默认推断值；若 primary 是 Entity，返回 LevelId / TemplateId / BlueprintType / 当前 Pos / 大纲文件夹；若 primary 是 LevelPlay，仅返回 LevelId；若 primary 是 EntityTemplate，返回 TemplateId / BlueprintType；其它类型只回显 Uid；若工具上下文没有 primary，则回退返回当前 UE 编辑器打开关卡的 LevelId。",
            Category: "introspect",
            Parameters:
            {
                Type: "object",
                Properties:
                {}
            },
            Returns:
            {
                Type: "object",
                Description: '{ Primary: {Uid, ObjectType, DisplayName}, Inferred: {Level: {Type:"resolved"|"conflict"|"none", ...}, TemplateId?, BlueprintType?, Position?, FolderPath?} }'
            }
        }
    }
    Execute(e, t)
    {
        var i = (0, AiToolUtils_1.inferToolContext)(t; this.KgS; this.XgS);
        t = (0, AiToolUtils_1.getPrimaryContextObject)(t);
        return t ?
        {
            Success: !0,
            Data:
            {
                Primary:
                {
                    Uid: t.Uid,
                    ObjectType: t.ObjectType,
                    DisplayName: this.KgS.GetDisplayName(t.Uid),
                    FilePath: this.KgS.GetFilePath(t.Uid)
                },
                Inferred:
                {
                    Level: i.Level,
                    TemplateId: i.TemplateId,
                    TemplateName: i.TemplateName,
                    BlueprintType: i.BlueprintType,
                    Position: i.ReferencePos,
                    FolderPath: i.FolderPath
                }
            }
        } :
        {
            Success: !0,
            Data:
            {
                Primary: void 0,
                Inferred:
                {
                    Level: i.Level
                }
            }
        }
    }
}
exports.ReadActiveContextTool = ReadActiveContextTool;
//# sourceMappingURL=ReadActiveContextTool.js.map

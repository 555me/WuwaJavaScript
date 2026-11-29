"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeleteEntityTemplateTool = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
class DeleteEntityTemplateTool
{
    constructor(e, t)
    {
        this.NvS = e;
        this.UvS = t;
        this.Definition = {
            Name: "delete_entity_template",
            Description: "删除一个实体模板（EntityTemplate）；不会清理已经派生出来的实体。优先使用 Uid，亦可显式传 BlueprintType。",
            Category: "delete",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "可选；目标 EntityTemplate Uid（与 BlueprintType 二选一）"
                    },
                    BlueprintType:
                    {
                        Type: "string",
                        Description: "可选；目标实体模板的蓝图类型字符串"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "删除结果 { Uid, BlueprintType }"
            }
        }
    }
    Execute(e, t)
    {
        var i = "string" == typeof e.Uid && 0 < e.Uid.length ? e.Uid : void 0;
        e = ("string" == typeof e.BlueprintType && 0 < e.BlueprintType.length ? e.BlueprintType : void 0) ?? (void 0 !== i ? (0, EditorObjectUid_1.getIdByUid)(i) : void 0);
        if (!e) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "需要提供 Uid 或 BlueprintType"
            }
        };
        i = i ?? (0, EditorObjectUid_1.genEntityTemplateUid)(e);
        if (!this.UvS.GetEntityTemplateByBpType(e)) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `实体模板 ${e} 不存在`
            }
        };
        try
        {
            this.NvS.DeleteEntityTemplate(e)
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "DELETE_FAILED",
                    Message: e instanceof Error ? e.message : "删除实体模板失败"
                }
            }
        }
        return {
            Success: !0,
            Data:
            {
                Uid: i,
                BlueprintType: e
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [i]
            }
        }
    }
}
exports.DeleteEntityTemplateTool = DeleteEntityTemplateTool;
//# sourceMappingURL=DeleteEntityTemplateTool.js.map

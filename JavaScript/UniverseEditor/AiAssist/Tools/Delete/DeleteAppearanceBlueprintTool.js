"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeleteAppearanceBlueprintTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
ResponseUtil_1 = require("../Shared/ResponseUtil");
class DeleteAppearanceBlueprintTool
{
    constructor(e)
    {
        this.G0E = e;
        this.Definition = {
            Name: "delete_appearance_blueprint",
            Description: "删除一个外观蓝图资产。删除不可恢复，执行前请向用户确认。目标路径必须位于 /Game/Aki/UniverseEditor/Entity/ 之下（含其子目录），否则会被拒绝。若有实体模板引用该外观蓝图，默认拒绝删除并返回引用名单；确认后传 Force=true 强制执行。Force=true 只绕过实体模板引用检查，不会绕过目标路径必须在指定根目录下的限制。",
            Category: "delete",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    BpPath:
                    {
                        Type: "string",
                        Description: "目标外观蓝图资产路径，必须位于 /Game/Aki/UniverseEditor/Entity/ 之下（含其子目录）。可简写，自动补 / 前缀与 .资产名 后缀"
                    },
                    Force:
                    {
                        Type: "boolean",
                        Description: "可选；有实体模板引用时是否强制删除（默认 false）。仅绕过引用检查，不会绕过目标路径必须在 /Game/Aki/UniverseEditor/Entity/ 下的限制"
                    }
                },
                Required: ["BpPath"]
            },
            Returns:
            {
                Type: "object",
                Description: "删除结果 { BpPath, ReferencingTemplates }"
            }
        }
    }
    Execute(e)
    {
        var t = "string" == typeof e.BpPath && 0 < e.BpPath.length ? e.BpPath : void 0;
        return t ? (e = (0, AiToolUtils_1.parseOptionalBoolean)(e.Force, "Force")).Error || (t = this.G0E.Delete(t, e.Value ?? !1), (0, ResponseUtil_1.outcomeToToolResponse)(t; e => e.BpPath)) :
        {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "需要提供 BpPath"
            }
        }
    }
}
exports.DeleteAppearanceBlueprintTool = DeleteAppearanceBlueprintTool;
//# sourceMappingURL=DeleteAppearanceBlueprintTool.js.map

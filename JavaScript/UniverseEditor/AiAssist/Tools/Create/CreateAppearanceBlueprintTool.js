"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CreateAppearanceBlueprintTool = void 0;
const ResponseUtil_1 = require("../Shared/ResponseUtil");
class CreateAppearanceBlueprintTool
{
    constructor(e)
    {
        this.G0E = e;
        this.Definition = {
            Name: "create_appearance_blueprint",
            Description: "新增一个外观蓝图：复制一个现有外观蓝图资产到目标路径。外观蓝图是独立的底层资产（.uasset），本工具只创建资产，不读写实体模板。SourceBpPath 缺省时使用内置 Mesh 外观蓝图模板。目标路径已存在则失败。目标路径必须位于 /Game/Aki/UniverseEditor/Entity/ 之下（含其子目录），否则会被拒绝。",
            Category: "create",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    BpPath:
                    {
                        Type: "string",
                        Description: "目标外观蓝图资产路径，必须位于 /Game/Aki/UniverseEditor/Entity/ 之下（含其子目录）。可简写为 Game/... 或省略 .资产名 后缀（如 Game/Aki/.../Name），会自动归一化为 /Game/....<资产名> 形式"
                    },
                    SourceBpPath:
                    {
                        Type: "string",
                        Description: "可选；来源外观蓝图资产路径（同样支持简写），缺省时使用内置 Mesh 模板。来源路径不受目标根目录限制，可指向 /Game/Aki/UniverseEditor/Tip/ 等内置模板目录"
                    }
                },
                Required: ["BpPath"]
            },
            Returns:
            {
                Type: "object",
                Description: "新建结果 { BpPath, Rebuilt }"
            }
        }
    }
    async Execute(e)
    {
        var t = "string" == typeof e.BpPath && 0 < e.BpPath.length ? e.BpPath : void 0;
        return t ? (e = "string" == typeof e.SourceBpPath && 0 < e.SourceBpPath.length ? e.SourceBpPath : void 0; e = await this.G0E.Duplicate(e, t), (0, ResponseUtil_1.outcomeToToolResponse)(e; e => e.BpPath)) :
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
exports.CreateAppearanceBlueprintTool = CreateAppearanceBlueprintTool;
//# sourceMappingURL=CreateAppearanceBlueprintTool.js.map

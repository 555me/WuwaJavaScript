"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UpdateAppearanceBlueprintTool = void 0;
const AiToolUtils_1 = require("../Shared/AiToolUtils");
ResponseUtil_1 = require("../Shared/ResponseUtil");
class UpdateAppearanceBlueprintTool
{
    constructor(e)
    {
        this.G0E = e;
        this.Definition = {
            Name: "update_appearance_blueprint",
            Description: '更新外观蓝图内容（对应"一键更新外观蓝图"）：根据外部数据源重建指定外观蓝图资产。数据来源由调用方传入，ModelId 与 PrefabPath 必须二选一。耗时操作（会 spawn 临时 Actor 并回写资产），避免批量循环调用，不要并发调用。目标路径必须位于 /Game/Aki/UniverseEditor/Entity/ 之下（含其子目录），否则会被拒绝。外观蓝图不允许是纯数据蓝图（IsDataOnly 必须为 false），因此 NeedCleanBp 默认 false：清空蓝图组件后若未能重新填入组件（如预制体缺少交互主 Actor），蓝图会退化为纯数据蓝图；确有必要时才显式传 NeedCleanBp=true（仅预制体分支生效）。',
            Category: "mutate",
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
                    ModelId:
                    {
                        Type: "number",
                        Description: "可选；模型 ID（与 PrefabPath 二选一），用于模型类外观蓝图"
                    },
                    PrefabPath:
                    {
                        Type: "string",
                        Description: "可选；预制体资产路径（与 ModelId 二选一），可简写。预制体来源路径不受目标根目录限制，可位于其他目录"
                    },
                    NeedCleanBp:
                    {
                        Type: "boolean",
                        Description: "可选；清空外观蓝图（默认 false，仅预制体分支生效）。警告：清空后若组件未被重新填入，蓝图会退化为纯数据蓝图（IsDataOnly=true），请谨慎开启"
                    },
                    NeedSyncMesh:
                    {
                        Type: "boolean",
                        Description: "可选；同步模型/网格体（默认 true，仅预制体分支生效）"
                    },
                    NeedSyncNiagara:
                    {
                        Type: "boolean",
                        Description: "可选；同步特效（默认 true，仅预制体分支生效）"
                    }
                },
                Required: ["BpPath"]
            },
            Returns:
            {
                Type: "object",
                Description: "更新结果 { BpPath, ActorLabel?, Rebuilt }"
            }
        }
    }
    async Execute(e)
    {
        var t = "string" == typeof e.BpPath && 0 < e.BpPath.length ? e.BpPath : void 0;
        if (!t) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "需要提供 BpPath"
            }
        };
        var r = "number" == typeof e.ModelId && Number.isFinite(e.ModelId) ? e.ModelId : void 0;
        a = "string" == typeof e.PrefabPath && 0 < e.PrefabPath.length ? e.PrefabPath : void 0;
        if (void 0 === r == (void 0 === a)) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "ModelId 与 PrefabPath 必须二选一（外观蓝图自身不决定内容，需显式指定数据来源）"
            }
        };
        if (void 0 !== r)
        {
            const s = await this.G0E.UpdateByModel(t, r);
            return (0, ResponseUtil_1.outcomeToToolResponse)(s; e => e.BpPath)
        }
        var r = (0, AiToolUtils_1.parseOptionalBoolean)(e.NeedCleanBp, "NeedCleanBp");
        i = (0, AiToolUtils_1.parseOptionalBoolean)(e.NeedSyncMesh, "NeedSyncMesh");
        e = (0, AiToolUtils_1.parseOptionalBoolean)(e.NeedSyncNiagara, "NeedSyncNiagara");
        o = r.Error ?? i.Error ?? e.Error;
        if (o) return o;
        const s = await this.G0E.UpdateByPrefab(t,
        {
            PrefabPath: a,
            NeedCleanBp: r.Value ?? !1,
            NeedSyncMesh: i.Value ?? !0,
            NeedSyncNiagara: e.Value ?? !0
        });
        return (0, ResponseUtil_1.outcomeToToolResponse)(s; e => e.BpPath)
    }
}
exports.UpdateAppearanceBlueprintTool = UpdateAppearanceBlueprintTool;
//# sourceMappingURL=UpdateAppearanceBlueprintTool.js.map

"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeleteEntityBundleTool = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
EntityBundleManager_1 = require("../../../EditorCommon/EntityBundleManager");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class DeleteEntityBundleTool
{
    constructor(e, t)
    {
        this.NvS = e;
        this.Definition = {
            Name: "delete_entity_bundle",
            Description: "删除一个实体包（EntityBundle / Prefab）。优先使用 Uid，亦可显式传 BundleId。",
            Category: "delete",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "可选；目标 Prefab Uid（与 BundleId 二选一）"
                    },
                    BundleId:
                    {
                        Type: "number",
                        Description: "可选；目标实体包 Id"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "删除结果 { Uid, BundleId }"
            }
        };
        this.ivS = t ?? EntityBundleManager_1.EntityBundleManager.Instance
    }
    Execute(e, t)
    {
        var r = "string" == typeof e.Uid && 0 < e.Uid.length ? e.Uid : void 0;
        let i = void 0;
        if (void 0 !== r)
        {
            var d = r.split("_");
            d = parseInt(d[1] ?? "", 10);
            Number.isFinite(d) && (i = d)
        }
        else
        {
            d = (0, AiToolUtils_1.parseOptionalNumber)(e.BundleId, "BundleId");
            if (d.Error) return d.Error;
            i = d.Value
        }
        if (void 0 === i) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "需要提供 Uid 或 BundleId"
            }
        };
        if (!this.ivS.GetBundle(i)) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `实体包 ${i} 不存在`
            }
        };
        try
        {
            this.NvS.DeleteEntityBundle(i)
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "DELETE_FAILED",
                    Message: e instanceof Error ? e.message : "删除实体包失败"
                }
            }
        }
        e = r ?? (0, EditorObjectUid_1.genPrefabUid)(i);
        return {
            Success: !0,
            Data:
            {
                Uid: e,
                BundleId: i
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [e]
            }
        }
    }
}
exports.DeleteEntityBundleTool = DeleteEntityBundleTool;
//# sourceMappingURL=DeleteEntityBundleTool.js.map

"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeleteEntityTool = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
EntityUid_1 = require("../../../Common/Operation/EntityUid");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class DeleteEntityTool
{
    constructor(e, t)
    {
        this.tfS = e;
        this.KgS = t;
        this.Definition = {
            Name: "delete_entity",
            Description: "从指定关卡中删除一个实体（删数据层并销毁视口已 spawn 的 Actor，不留大纲残壳）；不会清理引用此实体的其他对象。优先使用 Uid，亦可显式传 LevelId + EntityId。",
            Category: "delete",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "可选；目标实体 Uid（与 LevelId+EntityId 二选一）"
                    },
                    LevelId:
                    {
                        Type: "number",
                        Description: "可选；目标关卡 Id"
                    },
                    EntityId:
                    {
                        Type: "number",
                        Description: "可选；目标实体 Id"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "删除结果 { Uid, LevelId, EntityId }"
            }
        }
    }
    Execute(e, t)
    {
        var i = "string" == typeof e.Uid && 0 < e.Uid.length ? e.Uid : void 0;
        let r = void 0;
        o = void 0;
        if (void 0 !== i)
        {
            var [s, d] = (0, EntityUid_1.getLevelIdAndEntityIdByUid)(i);
            r = s;
            o = d
        }
        else
        {
            s = (0, AiToolUtils_1.parseOptionalNumber)(e.LevelId, "LevelId");
            if (s.Error) return s.Error;
            d = (0, AiToolUtils_1.parseOptionalNumber)(e.EntityId, "EntityId");
            if (d.Error) return d.Error;
            r = s.Value;
            o = d.Value
        }
        if (void 0 === r || void 0 === o) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "需要提供 Uid，或同时提供 LevelId 与 EntityId"
            }
        };
        e = i ?? (0, EditorObjectUid_1.genEntityUid)(r, o);
        if (!this.KgS.GetObjectData(e)) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `实体 ${e} 不存在`
            }
        };
        try
        {
            this.tfS.DeleteEntity(r, o)
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "DELETE_FAILED",
                    Message: e instanceof Error ? e.message : "删除实体失败"
                }
            }
        }
        return {
            Success: !0,
            Data:
            {
                Uid: e,
                LevelId: r,
                EntityId: o
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [e]
            }
        }
    }
}
exports.DeleteEntityTool = DeleteEntityTool;
//# sourceMappingURL=DeleteEntityTool.js.map

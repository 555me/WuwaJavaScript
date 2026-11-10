"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DeleteLevelPlayTool = void 0;
const EditorObjectUid_1 = require("../../../Common/Operation/EditorObjectUid");
AiToolUtils_1 = require("../Shared/AiToolUtils");
class DeleteLevelPlayTool
{
    constructor(e, t)
    {
        this.tfS = e;
        this.KgS = t;
        this.Definition = {
            Name: "delete_level_play",
            Description: "删除一个玩法（LevelPlay）；不会清理引用此玩法的其他对象。优先使用 Uid，亦可显式传 LevelId + LevelPlayId。",
            Category: "delete",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    Uid:
                    {
                        Type: "string",
                        Description: "可选；目标 LevelPlay Uid（与 LevelId+LevelPlayId 二选一）"
                    },
                    LevelId:
                    {
                        Type: "number",
                        Description: "可选；玩法所属关卡 Id"
                    },
                    LevelPlayId:
                    {
                        Type: "number",
                        Description: "可选；玩法 Id"
                    }
                }
            },
            Returns:
            {
                Type: "object",
                Description: "删除结果 { Uid, LevelId, LevelPlayId }"
            }
        }
    }
    Execute(e, t)
    {
        var r = "string" == typeof e.Uid && 0 < e.Uid.length ? e.Uid : void 0;
        let i = void 0;
        l = void 0;
        if (void 0 !== r)
        {
            var o = r.split("_");
            s = parseInt(o[1] ?? "", 10);
            o = parseInt(o[2] ?? "", 10);
            Number.isFinite(s) && (i = s), Number.isFinite(o) && (l = o)
        }
        else
        {
            s = (0, AiToolUtils_1.parseOptionalNumber)(e.LevelId, "LevelId");
            if (s.Error) return s.Error;
            o = (0, AiToolUtils_1.parseOptionalNumber)(e.LevelPlayId, "LevelPlayId");
            if (o.Error) return o.Error;
            i = s.Value;
            l = o.Value
        }
        if (void 0 === i || void 0 === l) return {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "需要提供 Uid，或同时提供 LevelId 与 LevelPlayId"
            }
        };
        e = r ?? (0, EditorObjectUid_1.genLevelPlayUid)(i, l);
        if (!this.KgS.GetObjectData(e)) return {
            Success: !1,
            Error:
            {
                Code: "NOT_FOUND",
                Message: `玩法 ${e} 不存在`
            }
        };
        try
        {
            this.tfS.DeleteLevelPlay(l)
        }
        catch (e)
        {
            return {
                Success: !1,
                Error:
                {
                    Code: "DELETE_FAILED",
                    Message: e instanceof Error ? e.message : "删除玩法失败"
                }
            }
        }
        return {
            Success: !0,
            Data:
            {
                Uid: e,
                LevelId: i,
                LevelPlayId: l
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: [e]
            }
        }
    }
}
exports.DeleteLevelPlayTool = DeleteLevelPlayTool;
//# sourceMappingURL=DeleteLevelPlayTool.js.map

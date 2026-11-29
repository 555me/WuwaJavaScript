"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenLevelTool = void 0;
class OpenLevelTool
{
    constructor(e)
    {
        this.BvS = e;
        this.Definition = {
            Name: "open_level",
            Description: "打开/切换编辑器到指定 LevelId 对应的关卡地图。【副作用】整图切换：会卸载当前世界、可能触发保存提示，且为延迟异步执行（不会立即生效）。调用后需再调用 read_active_context 确认 Inferred.Level.LevelId 已变为目标值，再做后续创建。若目标已是当前关卡则不做任何操作（AlreadyOpen=true）。PIE 运行态下不可切换。",
            Category: "mutate",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    LevelId:
                    {
                        Type: "number",
                        Description: "目标关卡 Id"
                    }
                },
                Required: ["LevelId"]
            },
            Returns:
            {
                Type: "object",
                Description: "{ LevelId, LevelName, AlreadyOpen, Switching }"
            }
        }
    }
    Execute(e, r)
    {
        var t;
        e = Number(e.LevelId);
        return Number.isFinite(e) ? void 0 !== (t = this.BvS.OpenLevel(e)).ErrorCode ?
        {
            Success: !1,
            Error:
            {
                Code: t.ErrorCode,
                Message: t.ErrorMessage ?? "打开关卡失败"
            }
        } :
        {
            Success: !0,
            Data:
            {
                LevelId: e,
                LevelName: t.LevelName,
                AlreadyOpen: t.AlreadyOpen,
                Switching: t.Switching
            },
            Metadata:
            {
                ExecutionTimeMs: 0
            }
        } :
        {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "LevelId 必须是数字"
            }
        }
    }
}
exports.OpenLevelTool = OpenLevelTool;
//# sourceMappingURL=OpenLevelTool.js.map

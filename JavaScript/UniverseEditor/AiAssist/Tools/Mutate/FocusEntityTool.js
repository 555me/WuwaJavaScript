"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FocusEntityTool = void 0;
class FocusEntityTool
{
    constructor(e)
    {
        this.BvS = e;
        this.Definition = {
            Name: "focus_entity",
            Description: "把指定实体加载到编辑器视口并聚焦镜头过去。【用途】create_entity 只写数据层，其自带的视口加载不跳镜头；建完用本工具让实体显现并跳镜头。create_entity 在目标关卡已打开时会自动调用本操作的 focus=false 分支（只加载不跳镜头），显式传 LoadActor 时同理；若那里回报 ActorLoad.Loaded=false，可用本工具重试。编辑态从实体数据直接 spawn Actor（瞬态实体）或加载 uasset（持久化实体）→ 选中 → 聚焦。Focus=false 时只加载不跳镜头。只作用于当前已打开的关卡；若实体属于其它关卡，请先 open_level 切过去。返回 Loaded 表示 Actor 是否已显现（false 时附 Hint，可能需整图重载）。",
            Category: "mutate",
            Parameters:
            {
                Type: "object",
                Properties:
                {
                    EntityId:
                    {
                        Type: "number",
                        Description: "目标实体 Id"
                    },
                    LevelId:
                    {
                        Type: "number",
                        Description: "可选；实体所属关卡 Id。给了且非当前打开关卡时报错，提示先 open_level"
                    },
                    Focus:
                    {
                        Type: "boolean",
                        Description: "可选；是否把镜头聚焦到实体，默认 true。false 时只加载 Actor 不跳镜头"
                    }
                },
                Required: ["EntityId"]
            },
            Returns:
            {
                Type: "object",
                Description: "{ EntityId, Loaded, Focused, Hint? }"
            }
        }
    }
    Execute(e, t)
    {
        var o;
        s = Number(e.EntityId);
        return !Number.isFinite(s) || s <= 0 ?
        {
            Success: !1,
            Error:
            {
                Code: "INVALID_PARAMETERS",
                Message: "EntityId 必须是正数"
            }
        } : (o = void 0 === e.Focus || Boolean(e.Focus); e = void 0 === e.LevelId ? void 0 : Number(e.LevelId), void 0 !== (o = this.BvS.FocusEntity(s, o, e)).ErrorCode ?
        {
            Success: !1,
            Error:
            {
                Code: o.ErrorCode,
                Message: o.ErrorMessage ?? "聚焦实体失败"
            }
        } :
        {
            Success: !0,
            Data:
            {
                EntityId: s,
                Loaded: o.Loaded,
                Focused: o.Focused,
                ...void 0 !== o.Hint ?
                {
                    Hint: o.Hint
                } :
                {}
            },
            Metadata:
            {
                ExecutionTimeMs: 0,
                AffectedObjects: []
            }
        })
    }
}
exports.FocusEntityTool = FocusEntityTool;
//# sourceMappingURL=FocusEntityTool.js.map

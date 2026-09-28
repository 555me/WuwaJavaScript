"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckCharacterTagsRestrict = void 0;
const Log_1 = require("../../../Core/Common/Log");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckCharacterTagsRestrict extends LevelGeneralBase_1.LevelConditionBase
{
    constructor()
    {
        super(...arguments);
        this.upy = new Map
    }
    static cpy(e)
    {
        return e ? e.replace(/^\[/, "").replace(/\]$/, "").split(",") : []
    }
    static GetTagNames(e)
    {
        return [...LevelConditionCheckCharacterTagsRestrict.cpy(e.LimitParams?.get("RequireTags")), ...LevelConditionCheckCharacterTagsRestrict.cpy(e.LimitParams?.get("BanTags"))]
    }
    static RegisterEvents(e, t)
    {
        0 === this.apy.size && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie); this.hpy = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity);
        e = LevelConditionCheckCharacterTagsRestrict.GetTagNames(e).map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e));
        this.apy.set(t, e);
        this.lpy(t, e)
    }
    static UnRegisterEvents(e, t)
    {
        this.apy.delete(t) && (e = LevelConditionCheckCharacterTagsRestrict.GetTagNames(e).map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)); this._py(t, e); 0 === this.apy.size) && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie); this.hpy = void 0)
    }
    static lpy(e, t)
    {
        var a = this.hpy?.GetComponent(225);
        if (a)
            for (const r of t) a.AddTagAddOrRemoveListener(r, e)
    }
    static _py(e, t)
    {
        var a = this.hpy?.GetComponent(225);
        if (a)
            for (const r of t) a.RemoveTagAddOrRemoveListener(r, e)
    }
    dpy(e)
    {
        return LevelConditionCheckCharacterTagsRestrict.cpy(e).map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e))
    }
    mpy(e)
    {
        let t = this.upy.get(e.Id);
        return t || (t = {
            RequireTags: this.dpy(e.LimitParams?.get("RequireTags")),
            BanTags: this.dpy(e.LimitParams?.get("BanTags")),
            LastReached: !1
        }; this.upy.set(e.Id, t)), t
    }
    Check(e, t)
    {
        var a = this.mpy(e);
        if (0 === a.RequireTags.length && 0 === a.BanTags.length) return !1;
        var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (!r) return !1;
        const i = r.Entity?.GetComponent(225);
        if (!i) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 88, "[CheckRoleStateTag]无法获取当前角色BaseTagComponent组件"), !1;
        let s = !0;
        n = !1;
        return 0 < a.RequireTags.length && (s = a.RequireTags.every(e => i.HasTag(e))), 0 < a.BanTags.length && (n = a.BanTags.some(e => i.HasTag(e)));
        a.LastReached = n || !s, a.LastReached && Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckRoleStateTag]条件满足: 角色状态tag受限", ["条件Id", e.Id], ["白名单未全持有", !s], ["命中黑名单", n]), a.LastReached
    }
}
exports.LevelConditionCheckCharacterTagsRestrict = LevelConditionCheckCharacterTagsRestrict, (_a = LevelConditionCheckCharacterTagsRestrict).apy = new Map;
LevelConditionCheckCharacterTagsRestrict.hpy = void 0;
LevelConditionCheckCharacterTagsRestrict.xie = e =>
{
    for (var [t, a] of _a.apy) _a._py(t, a);
    _a.hpy = e?.Entity;
    for (var [r, i] of _a.apy) _a.lpy(r, i)
};
//# sourceMappingURL=LevelConditionCheckCharacterTagsRestrict.js.map

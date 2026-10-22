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
        this.QMy = new Map
    }
    static XMy(e)
    {
        return e ? e.replace(/^\[/, "").replace(/\]$/, "").split(",") : []
    }
    static GetTagNames(e)
    {
        return [...LevelConditionCheckCharacterTagsRestrict.XMy(e.LimitParams?.get("RequireTags")), ...LevelConditionCheckCharacterTagsRestrict.XMy(e.LimitParams?.get("BanTags"))]
    }
    static RegisterEvents(e, t)
    {
        0 === this.jMy.size && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie); this.$My = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity);
        e = LevelConditionCheckCharacterTagsRestrict.GetTagNames(e).map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e));
        this.jMy.set(t, e);
        this.WMy(t, e)
    }
    static UnRegisterEvents(e, t)
    {
        this.jMy.delete(t) && (e = LevelConditionCheckCharacterTagsRestrict.GetTagNames(e).map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)); this.KMy(t, e); 0 === this.jMy.size) && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie); this.$My = void 0)
    }
    static WMy(e, t)
    {
        var a = this.$My?.GetComponent(227);
        if (a)
            for (const r of t) a.AddTagAddOrRemoveListener(r, e)
    }
    static KMy(e, t)
    {
        var a = this.$My?.GetComponent(227);
        if (a)
            for (const r of t) a.RemoveTagAddOrRemoveListener(r, e)
    }
    YMy(e)
    {
        return LevelConditionCheckCharacterTagsRestrict.XMy(e).map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e))
    }
    zMy(e)
    {
        let t = this.QMy.get(e.Id);
        return t || (t = {
            RequireTags: this.YMy(e.LimitParams?.get("RequireTags")),
            BanTags: this.YMy(e.LimitParams?.get("BanTags")),
            LastReached: !1
        }; this.QMy.set(e.Id, t)), t
    }
    Check(e, t)
    {
        var a = this.zMy(e);
        if (0 === a.RequireTags.length && 0 === a.BanTags.length) return !1;
        var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (!r) return !1;
        const i = r.Entity?.GetComponent(227);
        if (!i) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 88, "[CheckRoleStateTag]无法获取当前角色BaseTagComponent组件"), !1;
        let s = !0;
        n = !1;
        return 0 < a.RequireTags.length && (s = a.RequireTags.every(e => i.HasTag(e))), 0 < a.BanTags.length && (n = a.BanTags.some(e => i.HasTag(e)));
        a.LastReached = n || !s, a.LastReached && Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelCondition", 88, "[CheckRoleStateTag]条件满足: 角色状态tag受限", ["条件Id", e.Id], ["白名单未全持有", !s], ["命中黑名单", n]), a.LastReached
    }
}
exports.LevelConditionCheckCharacterTagsRestrict = LevelConditionCheckCharacterTagsRestrict, (_a = LevelConditionCheckCharacterTagsRestrict).jMy = new Map, LevelConditionCheckCharacterTagsRestrict.$My = void 0;
LevelConditionCheckCharacterTagsRestrict.xie = e =>
{
    for (var [t, a] of _a.jMy) _a.KMy(t, a);
    _a.$My = e?.Entity;
    for (var [r, i] of _a.jMy) _a.WMy(r, i)
};
//# sourceMappingURL=LevelConditionCheckCharacterTagsRestrict.js.map

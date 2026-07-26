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
        this.zYv = new Map
    }
    static JYv(e)
    {
        return e ? e.replace(/^\[/, "").replace(/\]$/, "").split(",") : []
    }
    static GetTagNames(e)
    {
        return [...LevelConditionCheckCharacterTagsRestrict.JYv(e.LimitParams?.get("RequireTags")), ...LevelConditionCheckCharacterTagsRestrict.JYv(e.LimitParams?.get("BanTags"))]
    }
    static RegisterEvents(e, t)
    {
        0 === this.KYv.size && (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.xie); this.QYv = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity);
        e = LevelConditionCheckCharacterTagsRestrict.GetTagNames(e).map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e));
        this.KYv.set(t, e);
        this.XYv(t, e)
    }
    static UnRegisterEvents(e, t)
    {
        this.KYv.delete(t) && (e = LevelConditionCheckCharacterTagsRestrict.GetTagNames(e).map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)); this.YYv(t, e); 0 === this.KYv.size) && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.xie); this.QYv = void 0)
    }
    static XYv(e, t)
    {
        var a = this.QYv?.GetComponent(222);
        if (a)
            for (const r of t) a.AddTagAddOrRemoveListener(r, e)
    }
    static YYv(e, t)
    {
        var a = this.QYv?.GetComponent(222);
        if (a)
            for (const r of t) a.RemoveTagAddOrRemoveListener(r, e)
    }
    ZYv(e)
    {
        return LevelConditionCheckCharacterTagsRestrict.JYv(e).map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e))
    }
    ezv(e)
    {
        let t = this.zYv.get(e.Id);
        return t || (t = {
            RequireTags: this.ZYv(e.LimitParams?.get("RequireTags")),
            BanTags: this.ZYv(e.LimitParams?.get("BanTags")),
            LastReached: !1
        }; this.zYv.set(e.Id, t)), t
    }
    Check(e, t)
    {
        e = this.ezv(e);
        if (0 === e.RequireTags.length && 0 === e.BanTags.length) return !1;
        var a = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (!a) return !1;
        const r = a.Entity?.GetComponent(222);
        if (!r) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelCondition", 88, "[CheckRoleStateTag]无法获取当前角色BaseTagComponent组件"), !1;
        let i = !0;
        s = !1;
        return 0 < e.RequireTags.length && (i = e.RequireTags.every(e => r.HasTag(e))), 0 < e.BanTags.length && (s = e.BanTags.some(e => r.HasTag(e)));
        e.LastReached = s || !i, e.LastReached
    }
}
exports.LevelConditionCheckCharacterTagsRestrict = LevelConditionCheckCharacterTagsRestrict, (_a = LevelConditionCheckCharacterTagsRestrict).KYv = new Map;
LevelConditionCheckCharacterTagsRestrict.QYv = void 0;
LevelConditionCheckCharacterTagsRestrict.xie = e =>
{
    for (var [t, a] of _a.KYv) _a.YYv(t, a);
    _a.QYv = e?.Entity;
    for (var [r, i] of _a.KYv) _a.XYv(r, i)
};
//# sourceMappingURL=LevelConditionCheckCharacterTagsRestrict.js.map

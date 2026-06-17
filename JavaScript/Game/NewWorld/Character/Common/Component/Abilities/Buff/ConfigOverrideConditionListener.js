"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ConfigOverrideConditionListener = void 0;
const GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
class ConfigOverrideConditionListener
{
    constructor()
    {
        this.npp = new Map;
        this.spp = 0;
        this.hpp = new Map;
        this.lpp = () =>
        {
            this._pp()
        }
    }
    ResolveOverrideConfigRule(e)
    {
        if (e?.length)
            for (const t of e)
                if (this.upp(t)) return t
    }
    GetCurrentConfigId(e)
    {
        return this.npp.get(e)?.CurrentOverrideConfigId
    }
    AddListener(e, t, i, r)
    {
        if (e?.length)
        {
            var n = new Set;
            for (const o of e) n.add(o.ConditionType);
            for (const a of n) this.cpp(a);
            var s = ++this.spp;
            r = {
                ListenerId: s,
                ConditionTypes: n,
                CurrentOverrideConfigId: r,
                ConfigOverrides: [...e],
                Callback: t
            };
            return this.npp.set(s, r), i && t(),
            {
                ListenerId: r.ListenerId
            }
        }
    }
    RemoveListener(e)
    {
        var t = this.npp.get(e);
        if (t)
        {
            this.npp.delete(e);
            for (const i of t.ConditionTypes) this.dpp(i);
            return {
                ListenerId: t.ListenerId
            }
        }
    }
    Clear()
    {
        this.npp.clear();
        for (var [e, t] of this.hpp) 0 < t && this.mpp(e);
        this.hpp.clear()
    }
    ClearObject()
    {
        return !0
    }
    upp(e)
    {
        return 1 === e.ConditionType && !((e = e.ConditionString.split("#")).length < 2) && 1 === Number(e[0]) && (e = e[1]; this.gpp(e))
    }
    gpp(i)
    {
        return (ModelManager_1.ModelManager.SceneTeamModel?.GetTeamEntities() ?? []).some(e =>
        {
            var t;
            e = e.Entity?.GetComponent(221);
            return !!e && (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i), e.HasTag(t))
        })
    }
    cpp(e)
    {
        var t = this.hpp.get(e) ?? 0;
        0 === t && this.fpp(e);
        this.hpp.set(e, t + 1)
    }
    fpp(e)
    {
        1 === e && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.lpp)
    }
    dpp(e)
    {
        var t = this.hpp.get(e) ?? 0;
        t <= 0 || (this.hpp.set(e; t = t - 1); 0 == t && this.mpp(e))
    }
    mpp(e)
    {
        1 === e && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.lpp)
    }
    _pp()
    {
        for (var [e, t] of this.npp) t.ConditionTypes.has(1) && this.Cpp([e])
    }
    Cpp(e)
    {
        for (const r of e)
        {
            var t;
            i = this.npp.get(r);
            i && (t = this.ResolveOverrideConfigRule(i.ConfigOverrides)?.OverrideConfigId) !== i.CurrentOverrideConfigId && (i.CurrentOverrideConfigId = t, i.Callback())
        }
    }
}
exports.ConfigOverrideConditionListener = ConfigOverrideConditionListener;
//# sourceMappingURL=ConfigOverrideConditionListener.js.map

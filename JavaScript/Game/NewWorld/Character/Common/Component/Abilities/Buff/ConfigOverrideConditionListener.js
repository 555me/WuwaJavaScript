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

        this.wfp = new Map;
        this.Pfp = 0;
        this.Afp = new Map;
        this.Ufp = () =>
        {

            this.Dfp()
        }
    }
    ResolveOverrideConfigRule(e)
    {

        if (e?.length)
            for (const t of e)
                if (this.xfp(t)) return t
    }
    GetCurrentConfigId(e)
    {

        return this.wfp.get(e)?.CurrentOverrideConfigId
    }
    AddListener(e, t, i, r)
    {

        if (e?.length)
        {

            var n = new Set;
            for (const o of e) n.add(o.ConditionType);
            for (const a of n) this.Bfp(a);
            var s = ++this.Pfp;
            r = {

                ListenerId: s,
                ConditionTypes: n,
                CurrentOverrideConfigId: r,
                ConfigOverrides: [...e],
                Callback: t
            };
            return this.wfp.set(s, r), i && t(),
            {

                ListenerId: r.ListenerId
            }
        }
    }
    RemoveListener(e)
    {

        var t = this.wfp.get(e);
        if (t)
        {

            this.wfp.delete(e);
            for (const i of t.ConditionTypes) this.kfp(i);
            return {

                ListenerId: t.ListenerId
            }
        }
    }
    Clear()
    {

        this.wfp.clear();
        for (var [e, t] of this.Afp) 0 < t && this.qfp(e);
        this.Afp.clear()
    }
    ClearObject()
    {

        return !0
    }
    xfp(e)
    {

        return 1 === e.ConditionType && !((e = e.ConditionString.split("#")).length < 2) && 1 === Number(e[0]) && (e = e[1]; this.Gfp(e))
    }
    Gfp(i)
    {

        return (ModelManager_1.ModelManager.SceneTeamModel?.GetTeamEntities() ?? []).some(e =>
        {

            var t;
            e = e.Entity?.GetComponent(220);
            return !!e && (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i), e.HasTag(t))
        })
    }
    Bfp(e)
    {

        var t = this.Afp.get(e) ?? 0;
        0 === t && this.Ofp(e);
        this.Afp.set(e, t + 1)
    }
    Ofp(e)
    {

        1 === e && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam; this.Ufp)
    }
    kfp(e)
    {

        var t = this.Afp.get(e) ?? 0;
        t <= 0 || (this.Afp.set(e; t = t - 1); 0 == t && this.qfp(e))
    }
    qfp(e)
    {

        1 === e && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam; this.Ufp)
    }
    Dfp()
    {

        for (var [e, t] of this.wfp) t.ConditionTypes.has(1) && this.Ffp([e])
    }
    Ffp(e)
    {

        for (const r of e)
        {

            var t;
            i = this.wfp.get(r);
            i && (t = this.ResolveOverrideConfigRule(i.ConfigOverrides)?.OverrideConfigId) !== i.CurrentOverrideConfigId && (i.CurrentOverrideConfigId = t, i.Callback())
        }
    }
}
exports.ConfigOverrideConditionListener = ConfigOverrideConditionListener;
//# sourceMappingURL=ConfigOverrideConditionListener.js.map

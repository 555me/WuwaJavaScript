"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ConfigOverrideConditionListener = void 0;
const GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager");
class ConfigOverrideConditionListener {
    constructor() {
        this.ynp = new Map, this.Snp = 0, this.Mnp = new Map, this.Enp = () => {
            this.Inp()
        }
    }
    ResolveOverrideConfigRule(e) {
        if (e?.length)
            for (const t of e)
                if (this.Tnp(t)) return t
    }
    GetCurrentConfigId(e) {
        return this.ynp.get(e)?.CurrentOverrideConfigId
    }
    AddListener(e, t, i, r) {
        if (e?.length) {
            var n = new Set;
            for (const o of e) n.add(o.ConditionType);
            for (const a of n) this.Rnp(a);
            var s = ++this.Snp,
                r = {
                    ListenerId: s,
                    ConditionTypes: n,
                    CurrentOverrideConfigId: r,
                    ConfigOverrides: [...e],
                    Callback: t
                };
            return this.ynp.set(s, r), i && t(), {
                ListenerId: r.ListenerId
            }
        }
    }
    RemoveListener(e) {
        var t = this.ynp.get(e);
        if (t) {
            this.ynp.delete(e);
            for (const i of t.ConditionTypes) this.Lnp(i);
            return {
                ListenerId: t.ListenerId
            }
        }
    }
    Clear() {
        this.ynp.clear();
        for (var [e, t] of this.Mnp) 0 < t && this.bnp(e);
        this.Mnp.clear()
    }
    ClearObject() {
        return !0
    }
    Tnp(e) {
        return 1 === e.ConditionType && !((e = e.ConditionString.split("#")).length < 2) && 1 === Number(e[0]) && (e = e[1], this.wnp(e))
    }
    wnp(i) {
        return (ModelManager_1.ModelManager.SceneTeamModel?.GetTeamEntities() ?? []).some(e => {
            var t, e = e.Entity?.GetComponent(220);
            return !!e && (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i), e.HasTag(t))
        })
    }
    Rnp(e) {
        var t = this.Mnp.get(e) ?? 0;
        0 === t && this.Pnp(e), this.Mnp.set(e, t + 1)
    }
    Pnp(e) {
        1 === e && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.Enp)
    }
    Lnp(e) {
        var t = this.Mnp.get(e) ?? 0;
        t <= 0 || (this.Mnp.set(e, t = t - 1), 0 == t && this.bnp(e))
    }
    bnp(e) {
        1 === e && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this.Enp)
    }
    Inp() {
        for (var [e, t] of this.ynp) t.ConditionTypes.has(1) && this.Anp([e])
    }
    Anp(e) {
        for (const r of e) {
            var t, i = this.ynp.get(r);
            i && (t = this.ResolveOverrideConfigRule(i.ConfigOverrides)?.OverrideConfigId) !== i.CurrentOverrideConfigId && (i.CurrentOverrideConfigId = t, i.Callback())
        }
    }
}
exports.ConfigOverrideConditionListener = ConfigOverrideConditionListener;
//# sourceMappingURL=ConfigOverrideConditionListener.js.map
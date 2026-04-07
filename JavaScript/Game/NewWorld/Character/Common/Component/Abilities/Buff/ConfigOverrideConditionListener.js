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
        this.brp = new Map, this.wrp = 0, this.Prp = new Map, this.Arp = () => {
            this.Urp()
        }
    }
    ResolveOverrideConfigRule(e) {
        if (e?.length)
            for (const t of e)
                if (this.Drp(t)) return t
    }
    GetCurrentConfigId(e) {
        return this.brp.get(e)?.CurrentOverrideConfigId
    }
    AddListener(e, t, i, r) {
        if (e?.length) {
            var n = new Set;
            for (const o of e) n.add(o.ConditionType);
            for (const a of n) this.xrp(a);
            var s = ++this.wrp,
                r = {
                    ListenerId: s,
                    ConditionTypes: n,
                    CurrentOverrideConfigId: r,
                    ConfigOverrides: [...e],
                    Callback: t
                };
            return this.brp.set(s, r), i && t(), {
                ListenerId: r.ListenerId
            }
        }
    }
    RemoveListener(e) {
        var t = this.brp.get(e);
        if (t) {
            this.brp.delete(e);
            for (const i of t.ConditionTypes) this.Brp(i);
            return {
                ListenerId: t.ListenerId
            }
        }
    }
    Clear() {
        this.brp.clear();
        for (var [e, t] of this.Prp) 0 < t && this.krp(e);
        this.Prp.clear()
    }
    Drp(e) {
        return 1 === e.ConditionType && !((e = e.ConditionString.split("#")).length < 2) && 1 === Number(e[0]) && (e = e[1], this.qrp(e))
    }
    qrp(i) {
        return (ModelManager_1.ModelManager.SceneTeamModel?.GetTeamEntities() ?? []).some(e => {
            var t, e = e.Entity?.GetComponent(220);
            return !!e && (t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(i), e.HasTag(t))
        })
    }
    xrp(e) {
        var t = this.Prp.get(e) ?? 0;
        0 === t && this.Grp(e), this.Prp.set(e, t + 1)
    }
    Grp(e) {
        1 === e && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.Arp)
    }
    Brp(e) {
        var t = this.Prp.get(e) ?? 0;
        t <= 0 || (this.Prp.set(e, t = t - 1), 0 == t && this.krp(e))
    }
    krp(e) {
        1 === e && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this.Arp)
    }
    Urp() {
        for (var [e, t] of this.brp) t.ConditionTypes.has(1) && this.Orp([e])
    }
    Orp(e) {
        for (const r of e) {
            var t, i = this.brp.get(r);
            i && (t = this.ResolveOverrideConfigRule(i.ConfigOverrides)?.OverrideConfigId) !== i.CurrentOverrideConfigId && (i.CurrentOverrideConfigId = t, i.Callback())
        }
    }
}
exports.ConfigOverrideConditionListener = ConfigOverrideConditionListener;
//# sourceMappingURL=ConfigOverrideConditionListener.js.map
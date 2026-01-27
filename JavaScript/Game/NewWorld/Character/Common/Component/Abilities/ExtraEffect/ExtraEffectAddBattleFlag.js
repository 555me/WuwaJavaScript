"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AddBattleFlag = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    ExtraEffectBase_1 = require("./ExtraEffectBase");
class AddBattleFlag extends ExtraEffectBase_1.BuffEffect {
    constructor() {
        super(...arguments), this.LNc = 1, this.KXo = [], this.wNc = [], this.OZc = void 0, this.God = !0, this.RNc = ""
    }
    InitParameters(e) {
        switch (this.LNc = Number(e.ExtraEffectParameters[0]), this.RNc = e.ExtraEffectParameters[2], this.LNc) {
            case 2:
                this.KXo = e.ExtraEffectParameters[1].split("#").map(e => Number(e));
                break;
            case 3:
                this.wNc = e.ExtraEffectParameters[1].split("#").map(e => Number(e))
        }
        var t = e.ExtraEffectParameters[3];
        t && (this.OZc = new Set(t.split("#").map(e => Number(e)))), this.God = 1 === Number(e.ExtraEffectParameters[4] ?? 1)
    }
    OnExecute(e) {
        if (!e || this.God) return this.RNc
    }
    GetDebugEffectString() {
        let e = "";
        switch (this.LNc) {
            case 1:
                e = "所有技能";
                break;
            case 2:
                e = "技能Id " + this.KXo;
                break;
            case 3:
                e = "技能类型 " + this.wNc
        }
        return `添加战斗标记 ${this.RNc} 到 ` + e
    }
    CheckExecutable() {
        return this.OwnerBuffComponent?.HasBuffAuthority() ?? !1
    }
    static Fod(e, t, s) {
        var r = e.GetComponent(183),
            e = r?.BuffEffectManager;
        if (e)
            for (const a of e.FilterById(76))
                if (a.Check({}, r) && !a.OZc?.has(t.SkillId)) {
                    let e = void 0;
                    switch (a.LNc) {
                        case 1:
                            e = a.Execute(s);
                            break;
                        case 2:
                            a.KXo.includes(t.SkillId) && (e = a.Execute(s));
                            break;
                        case 3:
                            a.wNc.includes(t.SkillInfo.SkillGenre) && (e = a.Execute(s))
                    }
                    e && t.BattleFlags.push(e)
                }
    }
    static ApplyEffects(e, t) {
        t.BattleFlags = [], this.Fod(e, t, !1);
        var e = e.GetComponent(0),
            s = e?.IsVision(),
            e = e?.GetSummonerId();
        s && e && (s = ModelManager_1.ModelManager.CreatureModel.GetEntity(e)?.Entity) && this.Fod(s, t, !0), t.BattleFlags.length
    }
}
exports.AddBattleFlag = AddBattleFlag;
//# sourceMappingURL=ExtraEffectAddBattleFlag.js.map
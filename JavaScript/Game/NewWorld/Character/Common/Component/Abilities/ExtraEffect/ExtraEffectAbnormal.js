"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.ConvertAbnormalLight = exports.AbnormalDark = exports.AbnormalLight = exports.AbnormalWind = exports
    .AbnormalFire = exports.AbnormalIce = exports.AbnormalThunder = void 0;
const ActiveBuffConfigs_1 = require("../Buff/ActiveBuffConfigs"),
    CharacterAttributeTypes_1 = require("../CharacterAttributeTypes"),
    ExtraEffectBase_1 = require("./ExtraEffectBase"),
    ExtraExecutionEffect_1 = require("./ExtraExecutionEffect");
class AbnormalThunder extends ExtraExecutionEffect_1.PeriodExecution {
    constructor() {
        super(...arguments), this.ReductionRateThunder = 0, this.ReductionRateExplode = 0, this.ExplodeBuffId =
            0, this.ExecuteAddBuffId = 0
    }
    InitParameters(t) {
        t.ExtraEffectParameters && (this.ReductionRateThunder = Number(t.ExtraEffectParameters[0] ?? 0) *
            CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND, this.ReductionRateExplode = Number(t
                .ExtraEffectParameters[1] ?? 0) * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND, this
            .ExplodeBuffId = Number(t.ExtraEffectParameters[2] ?? 0), this.ExecuteAddBuffId = Number(t
                .ExtraEffectParameters[5] ?? 0))
    }
    OnExecute() {
        this.BuffEffectExecutePush();
        var t = this.OwnerBuffComponent,
            e = Math.ceil(this.Buff.StackCount * this.ReductionRateThunder),
            r = (0 < e && t.RemoveBuff(this.BuffId, e, "电磁效应触发时移除buff"), t.GetBuffById(this.ExplodeBuffId));
        r && (e = Math.ceil(r.StackCount * this.ReductionRateExplode), t.RemoveBuff(this.ExplodeBuffId, e,
            "电磁效应触发时移除buff")), 0 < this.ExecuteAddBuffId && this.OwnerBuffComponent?.AddIterativeBuff(this
            .ExecuteAddBuffId, this.Buff, void 0, !0, "电磁效应触发时buff添加")
    }
    DoBuffStackOverflow(t, e, r) {
        e -= r;
        0 < e && 0 < this.ExplodeBuffId && this.OwnerBuffComponent?.AddIterativeBuff(this.ExplodeBuffId, this
            .Buff, e, !0, "电磁效应叠层溢出添加")
    }
}
exports.AbnormalThunder = AbnormalThunder;
class AbnormalIce extends ExtraEffectBase_1.BuffEffect {
    constructor() {
        super(...arguments), this.OQo = 0, this.HQo = new Array
    }
    InitParameters(t) {
        if (this.HQo.length = 0, t.ExtraEffectParameters)
            for (const r of t.ExtraEffectParameters[0]?.split("|") ?? []) {
                var e = r.trim()
                    .split("#");
                this.HQo.push(e.map(t => Number(t.trim())))
            }
    }
    OnExecute() {}
    OnCreated() {}
    OnRemoved() {}
    OnStackIncreased(t, e, r) {}
    OnStackDecreased(t, e, r) {}
    ClearModifier() {
        var t = this.ExactOwnerEntity?.GetComponent(186);
        this.OQo && (t?.RemoveModifier(CharacterAttributeTypes_1.EAttributeId.vVn, this.OQo), this.OQo = 0)
    }
    RefreshModifier(r) {
        this.ClearModifier();
        var t = this.ExactOwnerEntity?.GetComponent(186);
        if (t) {
            let e = 0;
            for (let t = this.HQo.length - 1; 0 <= t; t--) {
                var [s, i] = this.HQo[t];
                if (s <= r) {
                    e = i;
                    break
                }
            }
            this.OQo = t.AddModifier(CharacterAttributeTypes_1.EAttributeId.vVn, {
                Type: 2,
                Value1: e - CharacterAttributeTypes_1.PER_TEN_THOUSAND,
                Value2: 0,
                SourceAttributeId: CharacterAttributeTypes_1.EAttributeId.vVn,
                SourceCalculationType: 0,
                SourceEntity: this.Buff?.InstigatorId ?? ActiveBuffConfigs_1.NULL_INSTIGATOR_ID
            })
        }
    }
}
exports.AbnormalIce = AbnormalIce;
class AbnormalFire extends ExtraEffectBase_1.BuffEffect {
    OnExecute() {}
    OnPeriodCallback() {}
}
exports.AbnormalFire = AbnormalFire;
class AbnormalWind extends ExtraExecutionEffect_1.PeriodExecution {
    OnExecute() {}
    OnPeriodCallback() {}
}
exports.AbnormalWind = AbnormalWind;
class AbnormalLight extends ExtraExecutionEffect_1.PeriodExecution {
    OnExecute() {}
    OnPeriodCallback() {}
}
exports.AbnormalLight = AbnormalLight;
class AbnormalDark extends ExtraEffectBase_1.BuffEffect {
    OnExecute() {}
    OnPeriodCallback() {}
}
exports.AbnormalDark = AbnormalDark;
class ConvertAbnormalLight extends ExtraExecutionEffect_1.PeriodExecution {
        constructor() {
            super(...arguments), this.Id_ = new Array, this.Sx1 = 0, this.Mx1 = 0
        }
        InitParameters(t) {
            this.Id_ = t.ExtraEffectParameters[0].split("|")
                .map(t => t.split("#")
                    .map(t => Number(t))), this.Sx1 = Number(t.ExtraEffectParameters[1] ?? ConvertAbnormalLight
                .Ex1), this.Mx1 = Number(t.ExtraEffectParameters[2] ?? 0), this.TargetType = Number(t
                    .ExtraEffectParameters[3] ?? 0)
        }
        OnExecute() {
            var t = this.OwnerBuffComponent;
            if (t) {
                let r = 0;
                var s = t.GetBuffHandleByEffectId(this.Sx1);
                if (s) {
                    for (const h of s) {
                        var i = t.GetBuffByHandle(h);
                        if (i) {
                            if (!((r += i.StackCount) <= this.Mx1 || 0 === this.Mx1)) {
                                t.RemoveBuffByHandle(h, i.StackCount - (r - this.Mx1), ConvertAbnormalLight.pLe),
                                    r = this.Mx1;
                                break
                            }
                            t.RemoveBuffByHandle(h, -1, ConvertAbnormalLight.pLe)
                        }
                    }
                    let e = 0;
                    for (let t = this.Id_.length - 1; 0 <= t; t--) {
                        var [a, o] = this.Id_[t];
                        if (r >= a) {
                            e = o;
                            break
                        }
                    }
                    e <= 0 || this.GetEffectTarget()
                        ?.AddIterativeBuff(e, this.Buff, void 0, !0, ConvertAbnormalLight.pLe)
                }
            }
        }
    }(exports.ConvertAbnormalLight = ConvertAbnormalLight)
    .Ex1 = 1005, ConvertAbnormalLight.pLe = "buff额外效果1102";
//# sourceMappingURL=ExtraEffectAbnormal.js.map

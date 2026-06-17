"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialSkillBuling = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    CharacterAttributeTypes_1 = require("../../Abilities/CharacterAttributeTypes"),
    SpecialSkillBase_1 = require("./SpecialSkillBase"),
    SLOT_COUNT = 4,
    SLOT_BITS = 2,
    SLOT_MASK = (1 << SLOT_BITS) - 1,
    slotSpecialEnergyType = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1;
class SpecialSkillBuling extends SpecialSkillBase_1.SpecialSkillBase {
    constructor() {
        super(...arguments), this.Jh = void 0, this.$te = void 0, this.Xte = void 0, this.n$t = void 0, this
            .ewu = [], this.gFd = void 0, this.CFd = !1, this.pFd = void 0, this.vFd = [], this._yo = (t, i,
            e) => {
                0 === i && 0 !== this.ewu.length && (this.ewu.length = 0, Log_1.Log.CheckDebug()) && Log_1.Log
                    .Debug("Battle", 67, "SpecialSkillBuling 卜灵特殊能量被清空")
            }
    }
    OnStart() {
        this.Jh = this.SpecialSkillComponent.Entity, this.$te = this.Jh.GetComponent(186), this.Xte = this.Jh
            .GetComponent(209), this.n$t = this.Jh.CheckGetComponent(3), this.fwu(), this.n$t
            ?.IsRoleAndCtrlByMe && (this.$te && (this.$te.AddListener(slotSpecialEnergyType, this._yo), this
                .CFd = !0), this.yFd(), this.SFd())
    }
    OnEnd() {
        this.CFd && this.$te?.RemoveListener(slotSpecialEnergyType, this._yo)
    }
    fwu() {
        this.ewu.length = 0;
        var i = this.$te?.GetCurrentValue(slotSpecialEnergyType) ?? 0;
        for (let t = 0; t < SLOT_COUNT; t++) {
            var e = (SLOT_COUNT - t - 1) * SLOT_BITS,
                e = (i & SLOT_MASK << e) >> e;
            this.vFd.push(0), 0 < e && (this.ewu.push(e), (e = this.MFd(t, e)) && this.Xte?.AddTag(e), this.vFd[
                t] = e)
        }
    }
    ModifySlotSpecialEnergy(t) {
        var i, e = t[1];
        void 0 !== e && CharacterAttributeTypes_1.specialEnergyIds.includes(e) ? void 0 === (i = t[2]) || i <
            0 || 3 <= i ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                "SpecialSkillBuling 槽位型特殊能量标记值不合法", ["slotEnergyType", i]) : 0 === i ? (t = t[3] ?? 1, this
                .RemoveSlotSpecialEnergy(e, t)) : this.AddSlotSpecialEnergy(e, i) : Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("Battle", 67, "SpecialSkillBuling 槽位型特殊能量Id不合法", ["specialEnergyId", e])
    }
    AddSlotSpecialEnergy(t, i) {
        this.ewu.length === SLOT_COUNT && this.ewu.shift(), this.ewu.push(i), this.SFd(), this.gwu()
    }
    RemoveSlotSpecialEnergy(t, i = 1) {
        for (let t = 0; t < i; t++) 0 < this.ewu.length && this.ewu.pop();
        this.SFd(), this.gwu()
    }
    gwu() {
        let t = 0;
        for (const i of this.ewu) t = (t <<= SLOT_BITS) + i;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "SpecialSkillBuling", ["卜灵特殊能量", this.ewu], ["",
            t
        ]), this.$te?.SetBaseValue(slotSpecialEnergyType, t)
    }
    GetSpecialEnergyType(t) {
        return this.ewu[t] ?? 0
    }
    yFd() {
        var t;
        this.gFd || (this.gFd = new Map, t = 2 + (1 << SLOT_BITS), this.gFd.set(t, -763924872), t = 1 + (2 <<
            SLOT_BITS), this.gFd.set(t, -1011739628), t = 1 + (1 << SLOT_BITS), this.gFd.set(t, -
            1546961632), t = 2 + (2 << SLOT_BITS), this.gFd.set(t, 1061036332), this.gFd.set(1,
            726762077), this.gFd.set(2, -1605189918), this.gFd.set(0, 481974939))
    }
    EFd() {
        var t;
        return 0 === this.ewu.length ? this.gFd?.get(0) : 1 === this.ewu.length ? this.gFd?.get(this.ewu[0]) : (
            t = this.ewu.length - 1, t = (this.ewu[t - 1] << SLOT_BITS) + this.ewu[t], this.gFd?.get(t))
    }
    SFd() {
        var t = this.EFd();
        (!t && this.pFd || t) && (this.Xte?.RemoveTag(this.pFd), this.pFd = void 0), t && (this.Xte?.AddTag(t),
            this.pFd = t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "SpecialSkillBuling", [
            "卜灵特殊能量Tag", this.pFd
        ]);
        for (let t = 0; t < SLOT_COUNT; t++) {
            var i = this.vFd[t],
                e = this.MFd(t, this.ewu[t] ?? 0);
            i && i === e || (i && this.Xte?.RemoveTag(i), e && this.Xte?.AddTag(e), this.vFd[t] = e)
        }
    }
    MFd(t, i) {
        if (1 === i) switch (t) {
            case 0:
                return -684077214;
            case 1:
                return 1503565066;
            case 2:
                return -2131570346;
            case 3:
                return -1330179523
        } else if (2 === i) switch (t) {
            case 0:
                return 1362022063;
            case 1:
                return -963438012;
            case 2:
                return -1745025559;
            case 3:
                return 498792026
        }
        return 0
    }
}
exports.SpecialSkillBuling = SpecialSkillBuling;
//# sourceMappingURL=SpecialSkillBuling.js.map

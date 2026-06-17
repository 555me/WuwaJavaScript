"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialEnergyBarQianXiaoSlot = void 0;
const Time_1 = require("../../../../../../Core/Common/Time"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    SpecialEnergyBarSlot_1 = require("../SpecialEnergyBarSlot"),
    START_LOCATION_X = -181,
    END_LOCATION_X = 187,
    GEAR_ROLLBACK_DURATION = 300,
    GLOW_EFFECT_DURATION = 1e3;
class SpecialEnergyBarQianXiaoSlot extends SpecialEnergyBarSlot_1.SpecialEnergyBarSlot {
    constructor() {
        super(...arguments), this.PointItem = void 0, this.GearItem = void 0, this.GlowItem = void 0, this
            .GlowSlider = void 0, this.GearRollbackCurve = void 0, this.FullEffectEnable = !1, this.ac = 0, this
            .jOm = 0, this.BNm = 0, this.kNm = !0, this.qNm = !1, this.ONm = !1, this.HOm = Vector_1.Vector
            .Create(), this.$Om = Vector_1.Vector.Create(), this.WOm = 0, this.wzd = 0
    }
    RefreshBarPercent(t = !1) {
        var i = this.PercentMachine.GetCurPercent(),
            s = 0 === this.ac && this.FullEffectEnable && this.GetKeyEnable(),
            h = this.SlotItemList[0],
            e = (this.KeyItem?.RefreshKeyEnable(s, t), i * END_LOCATION_X + (1 - i) * START_LOCATION_X),
            r = (this.HOm.X = e, this.PointItem?.SetUIRelativeLocation(this.HOm.ToUeVectorOld()), this.qNm ||
                this.ONm);
        this.qNm ? (this.qNm = !1, h.UpdatePercent(0, !1, !0)) : this.ONm && (this.ONm = !1, h.UpdatePercent(1,
                !1, !0), h.SetFullEffectVisible(!1)), 1 !== this.ac && s && this.kNm && (this.kNm = !1, h
                .PlayChangeEffectWithPercent(1)), 1 === this.ac ? (h.UpdatePercentWithFullEffect(i, 0 < i ? 1 :
                0, t), this.$Om.X = e, this.GearItem?.SetUIRelativeLocation(this.$Om.ToUeVectorOld())) : s ? h
            .UpdatePercentWithFullEffect(i, 0 < i ? 1 : 0, t) : r || h.UpdatePercent(i, !1, t), 0 === this.ac &&
            1 === this.wzd && 0 === i && h.PlayUseEffectWithPercent(this.wzd), this.wzd = i
    }
    Tick(t) {
        super.Tick(t), 2 === this.ac && (this.jOm += t, this.jOm >= GEAR_ROLLBACK_DURATION ? (this.$Om.X =
                END_LOCATION_X, this.GearItem?.SetUIRelativeLocation(this.$Om.ToUeVectorOld()), this
                .SetState(0)) : this.GearRollbackCurve && (t = this.GearRollbackCurve.GetFloatValue(this
                    .jOm * TimeUtil_1.TimeUtil.Millisecond), this.$Om.X = t * END_LOCATION_X + (1 - t) *
                this.WOm, this.GearItem?.SetUIRelativeLocation(this.$Om.ToUeVectorOld()))), 0 < this.BNm && this
            .BNm <= Time_1.Time.Now && (this.GlowItem?.SetUIActive(!1), this.BNm = 0)
    }
    SetState(t) {
        this.ac !== t && (0 === (this.ac = t) ? this.kNm = !0 : 1 === t ? (this.$Om.X = END_LOCATION_X, this
            .GearItem?.SetUIRelativeLocation(this.$Om.ToUeVectorOld()), this.GlowItem?.SetUIActive(!1),
            this.qNm = !0, this.RefreshBarPercent()) : (0 < (t = this.PercentMachine.GetCurPercent()) &&
            (this.GlowSlider?.SetValue(t), this.GlowItem?.SetUIActive(!0)), this.jOm = 0, this.WOm =
            this.GearItem.RelativeLocation.X, this.BNm = GLOW_EFFECT_DURATION + Time_1.Time.Now, this
            .kNm = !0))
    }
    SetFullEffectEnable(t) {
        this.FullEffectEnable !== t && (!(this.FullEffectEnable = t) && 2 !== this.ac && this.GetKeyEnable() &&
            (this.ONm = !0), this.RefreshBarPercent())
    }
    SetPointItem(t) {
        this.PointItem = t, this.HOm.FromUeVector(t.RelativeLocation)
    }
    SetGearItem(t) {
        this.GearItem = t, this.$Om.FromUeVector(t.RelativeLocation)
    }
    SetGearRollbackCurve(t) {
        this.GearRollbackCurve = t
    }
    StopCoolDownState() {
        2 === this.ac && (this.$Om.X = END_LOCATION_X, this.GearItem?.SetUIRelativeLocation(this.$Om
            .ToUeVectorOld()), this.SetState(0)), 0 < this.BNm && (this.BNm = 0, this.GlowItem?.SetUIActive(
            !1))
    }
    IsInSlotState(t) {
        return this.ac === t
    }
}
exports.SpecialEnergyBarQianXiaoSlot = SpecialEnergyBarQianXiaoSlot;
//# sourceMappingURL=SpecialEnergyBarQianXiaoSlot.js.map

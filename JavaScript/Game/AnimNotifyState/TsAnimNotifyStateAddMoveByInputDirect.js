"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    Vector_1 = require("../../Core/Utils/Math/Vector"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    CombatLog_1 = require("../Utils/CombatLog");
class AddMoveParams {
    constructor() {
        this.NowTime = 0, this.CurrentSpeed = 0, this.InputDirectCache = Vector_1.Vector.Create(), this
            .AccumulativeSpeedUpTime = 0, this.CharSkillComp = void 0, this.MoveComp = void 0, this.CharActorComp =
            void 0
    }
}
const paramMap = new Map;
class TsAnimNotifyStateAddMoveByInputDirect extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.MaxSpeed = 10, this.AccelerationTime = 0, this.DecelerationTime = 0, this
            .SpeedCurve = void 0, this.Distance = 0, this.Acceleration = 0, this.Deceleration = 0, this
            .TotalTime = 0, this.TmpVector = void 0
    }
    Constructor() {
        this.Acceleration = 0, this.Deceleration = 0, this.TotalTime = 0, this.TmpVector = void 0
    }
    K2_NotifyBegin(t, i, s) {
        t = t.GetOwner();
        if (!(t instanceof TsBaseCharacter_1.default)) return !1;
        this.TmpVector || (this.TmpVector = Vector_1.Vector.Create());
        var h = new AddMoveParams,
            e = t.CharacterActorComponent.Entity;
        return h.CharSkillComp = e.GetComponent(45), h.MoveComp = e.GetComponent(50), h.CharActorComp = t
            .CharacterActorComponent, paramMap.set(t.EntityId, h), this.TotalTime = s, this.AccelerationTime +
            this.DecelerationTime > s ? (CombatLog_1.CombatLog.Error("Skill", t.CharacterActorComponent.Entity,
                "加速时间+减速时间大于帧事件总时长", ["加速时间", this.AccelerationTime], ["减速时间", this.DecelerationTime], [
                    "总时长", this.TotalTime
                ], ["动画", i.GetName()]), !1) : (0 < this.AccelerationTime && (this.Acceleration = this
                .MaxSpeed / this.AccelerationTime), 0 < this.DecelerationTime && (this.Deceleration = this
                .MaxSpeed / this.DecelerationTime), !0)
    }
    K2_NotifyTick(t, i, s) {
        var h, e, t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && ((h = paramMap.get(t.EntityId)) ? ((e = t
                .CharacterActorComponent.InputDirectProxy)
            .IsNearlyZero() || h.InputDirectCache.DeepCopy(e), e = this.GetOffset(e, s, h), h.MoveComp
            ?.MoveCharacter(e, s, "TsAnimNotifyStateAddMoveByInputDirect"), h.NowTime += s, !0) : (
            CombatLog_1.CombatLog.Error("Skill", t.CharacterActorComponent.Entity,
                "没有找到对应的AddMoveParams", ["EntityId", t.EntityId]), !1))
    }
    K2_NotifyEnd(t, i) {
        t = t.GetOwner();
        return t instanceof TsBaseCharacter_1.default && (paramMap.delete(t.EntityId), !0)
    }
    GetNotifyName() {
        return "输入向量叠加位移"
    }
    GetOffset(t, i, s) {
        var h;
        return this.SpeedCurve ? this.IsDecelerating(t, s) ? this.DecelerationTime <= 0 ? this
            .SetCurrentSpeedFromCurve(s, 0) : this.AccelerationTime <= 0 ? (s.AccumulativeSpeedUpTime -= i, s
                .AccumulativeSpeedUpTime = Math.max(s.AccumulativeSpeedUpTime, 0), h = this.SpeedCurve
                .GetFloatValue(s.AccumulativeSpeedUpTime / this.DecelerationTime), this
                .SetCurrentSpeedFromCurve(s, h)) : (s.AccumulativeSpeedUpTime -= i * (this.AccelerationTime /
                    this.DecelerationTime), s.AccumulativeSpeedUpTime = Math.max(s.AccumulativeSpeedUpTime, 0),
                h = this.SpeedCurve.GetFloatValue(s.AccumulativeSpeedUpTime / this.AccelerationTime), this
                .SetCurrentSpeedFromCurve(s, h)) : this.AccelerationTime <= 0 ? (this.SetCurrentSpeedFromCurve(
                s, 1), s.AccumulativeSpeedUpTime = this.DecelerationTime) : (s.AccumulativeSpeedUpTime += i, s
                .AccumulativeSpeedUpTime = Math.min(s.AccumulativeSpeedUpTime, this.AccelerationTime), h = this
                .SpeedCurve.GetFloatValue(s.AccumulativeSpeedUpTime / this.AccelerationTime), this
                .SetCurrentSpeedFromCurve(s, h)) : this.IsDecelerating(t, s) ? this.Deceleration ? (s
                .CurrentSpeed -= this.Deceleration * i, s.CurrentSpeed = Math.max(s.CurrentSpeed, 0)) : s
            .CurrentSpeed = 0 : this.Acceleration ? (s.CurrentSpeed += this.Acceleration * i, s.CurrentSpeed =
                Math.min(s.CurrentSpeed, this.MaxSpeed)) : s.CurrentSpeed = this.MaxSpeed, this.TmpVector
            .DeepCopy(s.InputDirectCache), this.TmpVector.Normalize(), this.TmpVector.MultiplyEqual(s
                .CurrentSpeed * i), this.TmpVector
    }
    IsDecelerating(t, i) {
        var s = i.CharSkillComp?.GetSkillTargetForAns();
        if (0 < this.Distance && s) {
            var h = i.CharActorComp.ActorLocationProxy,
                s = this.GetTargetPosition(i, s);
            if (Vector_1.Vector.Dist2D(h, s) < this.Distance) return !0
        }
        return t.IsNearlyZero() || i.NowTime > this.TotalTime - this.DecelerationTime
    }
    SetCurrentSpeedFromCurve(t, i) {
        i = this.MaxSpeed * i;
        t.CurrentSpeed = i <= 0 ? 0 : i
    }
    GetTargetPosition(t, i) {
        var t = t.CharSkillComp.SkillTargetSocket,
            s = i.Entity.GetComponent(3);
        return t && s ? (s = s.Actor.Mesh.D_GetSocketLocation(FNameUtil_1.FNameUtil.GetDynamicFName(t)), this
            .TmpVector.DeepCopy(s)) : (t = i.Entity.GetComponent(1), this.TmpVector.DeepCopy(t
            .ActorLocationProxy)), this.TmpVector
    }
}
exports.default = TsAnimNotifyStateAddMoveByInputDirect;
//# sourceMappingURL=TsAnimNotifyStateAddMoveByInputDirect.js.map

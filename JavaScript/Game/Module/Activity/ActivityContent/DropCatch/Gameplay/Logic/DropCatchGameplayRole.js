"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayRole = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    Vector2D_1 = require("../../../../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    DropCatchGameplayAttribute_1 = require("./DropCatchGameplayAttribute"),
    DropCatchGameplayHelper_1 = require("./DropCatchGameplayHelper");
class DropCatchGameplayRole {
    constructor() {
        this.RolePos = Vector2D_1.Vector2D.Create(), this.RoleBoundCenter = Vector2D_1.Vector2D.Create(), this
            .BowlBoundCenter = Vector2D_1.Vector2D.Create(), this.RoleSize = Vector2D_1.Vector2D.Create(), this
            .BowlSize = Vector2D_1.Vector2D.Create(), this.RoleBoundsOffset = Vector2D_1.Vector2D.Create(), this
            .BowlBoundsOffset = Vector2D_1.Vector2D.Create(), this.RoleId = 0, this.AnimState = "idle_bowl_L", this
            .SkillState = "Disable", this.Speed = void 0, this.EnergyInner = 0, this.MaxEnergy = 0, this
            .EnergyGetRate = 0, this.EnergySelfRecover = 0, this.SkillReduceEnergy = 0, this
            .SkillReduceEnergyRateInterval = 0, this.SkillReduceEnergyRate = 0, this.SkillStartTime = 0, this
            .BowlBounds = {
                Left: 0,
                Right: 0,
                Top: 0,
                Bottom: 0
            }, this.RoleBounds = {
                Left: 0,
                Right: 0,
                Top: 0,
                Bottom: 0
            }, this.MoveDirection = 0, this.FacingDirection = 1, this.MaxOffsetX = 0, this.ShieldTime = 0, this
            .Context = void 0, this.FloatEffPos = Vector2D_1.Vector2D.Create()
    }
    get Energy() {
        return this.EnergyInner
    }
    set Energy(t) {
        var i;
        this.EnergyInner !== t && (0 === t && "InSkill" === this.SkillState && this.QKg(), (i = this.BBC(t, this
                .MaxEnergy)) !== this.SkillState && (this.SkillState = i, this.Context.GetProxy()
                .GetGameplayView()
                ?.UpdateRoleSkillState()), this.EnergyInner = t, this.Context.GetProxy()
            .GetGameplayView()
            ?.UpdateRoleEnergy())
    }
    BBC(t, i) {
        return 0 === t ? "Disable" : t === i ? "InSkill" === this.SkillState ? "InSkill" : "Enable" : "InSkill" ===
            this.SkillState ? "InSkill" : "Disable"
    }
    Init(t) {
        this.Context = t.Context;
        var i = this.Context.GetProxy()
            .GetGameplayConfig();
        i ? (this.MoveDirection = 0, this.FacingDirection = 1, this.SkillStartTime = 0, this.SkillState = "Disable",
                this.ShieldTime = 0, this.AnimState = "idle_bowl_L", this.RoleId = t.RoleId, (t = ConfigManager_1
                    .ConfigManager.DropCatchConfig?.GetDropCatchRoleById(this.RoleId)) ? (this.Speed =
                    new DropCatchGameplayAttribute_1.DropCatchGameplayAttribute("RoleSpeed", t.MoveSpeed), this
                    .Energy = 0, this.MaxEnergy = t.MaxEnergy, this.EnergyGetRate = t.EnergyGetRate, this
                    .EnergySelfRecover = t.EnergySelfRecover, this.SkillReduceEnergy = t.SkillReduceEnergy, this
                    .SkillReduceEnergyRateInterval = t.SkillReduceEnergyRateInterval * TimeUtil_1.TimeUtil
                    .InverseMillisecond, this.SkillReduceEnergyRate = t.SkillReduceEnergyRate, this.RolePos.Set(i
                        .RoleBornPos[0], i.RoleBornPos[1]), this.RoleSize.Set(t.RoleSize[0], t.RoleSize[1]), this
                    .BowlSize.Set(t.BowlSize[0], t.BowlSize[1]), this.RoleBoundsOffset.Set(t.RoleSizeBiasNew[0], t
                        .RoleSizeBiasNew[1]), this.BowlBoundsOffset.Set(t.BowlSizeBiasNew[0], t.BowlSizeBiasNew[1]),
                    this.MaxOffsetX = Math.max(this.BowlSize.X, this.RoleSize.X) / 2, this.UpdatePosition(0), this
                    .UpdateBounds()) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87,
                    "DropCatchRoleById is null, RoleId: " + this.RoleId)) : Log_1.Log.CheckError() && Log_1.Log
            .Error("DropCatch", 87, "GetGameplayConfig is null")
    }
    OnReadyTick(t) {
        this.UpdateDirection(), this.UpdatePosition(t), this.UpdateAnimationState()
    }
    OnTick(t) {
        this.UpdateDirection(), this.UpdateEnergy(t), this.UpdateShieldTime(t), this.UpdatePosition(t), this
            .UpdateBounds(), this.UpdateAnimationState()
    }
    UpdateDirection() {
        this.MoveDirection = this.Context.GetGameplayInputMgr()
            .Get(0, 0), 0 !== this.MoveDirection && (this.FacingDirection = this.MoveDirection)
    }
    UpdatePosition(t) {
        this.RolePos.X = MathUtils_1.MathUtils.Clamp(this.RolePos.X + this.Speed.GetFinalValue() * this
                .MoveDirection * t, this.Context.GetGameplayArea()
                .MinX + this.MaxOffsetX, this.Context.GetGameplayArea()
                .MaxX - this.MaxOffsetX), this.Context.GetProxy()
            .GetGameplayView()
            ?.GetRoleView()
            ?.UpdateRolePos(this.RolePos)
    }
    UpdateAnimationState() {
        var t = 0 !== this.MoveDirection,
            t = -1 === this.FacingDirection ? t ? "walk_bowl_R" : "idle_bowl_R" : t ? "walk_bowl_L" : "idle_bowl_L";
        this.AnimState !== t && (this.AnimState = t, this.Context.GetProxy()
            .GetGameplayView()
            ?.GetRoleView()
            ?.PlayAnimation(this.AnimState))
    }
    UpdateBounds() {
        this.RoleBoundCenter.Set(this.RolePos.X + this.RoleBoundsOffset.X, this.RolePos.Y + this.RoleBoundsOffset
            .Y), this.BowlBoundCenter.Set(this.RolePos.X + this.BowlBoundsOffset.X, this.RolePos.Y + this
                .BowlBoundsOffset.Y), DropCatchGameplayHelper_1.DropCatchGameplayHelper.CalculateBounds(this
                .RoleBoundCenter, this.RoleSize, this.RoleBounds), DropCatchGameplayHelper_1.DropCatchGameplayHelper
            .CalculateBounds(this.BowlBoundCenter, this.BowlSize, this.BowlBounds)
    }
    UpdateEnergy(t) {
        "InSkill" === this.SkillState ? this.ConsumeEnergy(t) : this.AddEnergy(this.EnergySelfRecover * t *
            TimeUtil_1.TimeUtil.Millisecond, !1)
    }
    GetBowlBounds() {
        return this.BowlBounds
    }
    GetRoleBounds() {
        return this.RoleBounds
    }
    AddEnergy(t, i) {
        let s = t;
        0 < s && (s = s * (i ? this.EnergyGetRate : 1) * (this.Context.GetProxy()
            .GetGameplayLogic()
            ?.GetEnergyGetRate() ?? 1)), this.Energy = MathUtils_1.MathUtils.Clamp(this.Energy + s, 0, this
            .MaxEnergy)
    }
    FullEnergy() {
        this.Energy = this.MaxEnergy
    }
    ConsumeEnergy(t) {
        var i;
        "InSkill" === this.SkillState && (i = this.Context.GetGameplayTimeMgr()
            .GetTime() - this.SkillStartTime, i = Math.floor(i / this.SkillReduceEnergyRateInterval), i = Math
            .pow(this.SkillReduceEnergyRate, i), i = this.SkillReduceEnergy * i * t * TimeUtil_1.TimeUtil
            .Millisecond, this.Energy = Math.max(0, this.Energy - i))
    }
    UseSkill() {
        this.SkillStartTime = this.Context.GetGameplayTimeMgr()
            .GetTime(), this.SkillState = "InSkill", this.Context.GetProxy()
            .GetGameplayView()
            ?.UpdateRoleSkillState(), this.OnSkillStart()
    }
    OnSkillStart() {}
    QKg() {
        "InSkill" === this.SkillState && (this.SkillStartTime = 0, this.SkillState = "Disable", this.Context
            .GetProxy()
            .GetGameplayView()
            ?.UpdateRoleSkillState(), this.Context.GetGameplayModifierMgr()
            .ClearAllSkillModifiers(), this.OnSkillEnd())
    }
    OnSkillEnd() {}
    AddShield(t) {
        this.ShieldTime = t * TimeUtil_1.TimeUtil.InverseMillisecond, this.Context.GetProxy()
            .GetGameplayView()
            ?.GetRoleView()
            ?.GetFxView()
            ?.PlayShield(), Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "添加护盾", ["time", t])
    }
    RemoveShield() {
        this.ShieldTime = 0, this.Context.GetProxy()
            .GetGameplayView()
            ?.GetRoleView()
            ?.GetFxView()
            ?.PlayShieldEnd(), Log_1.Log.CheckInfo() && Log_1.Log.Info("DropCatch", 87, "移除护盾")
    }
    UpdateShieldTime(t) {
        this.ShieldTime <= 0 || 0 < this.ShieldTime && (this.ShieldTime -= t, this.ShieldTime <= 0) && this
            .RemoveShield()
    }
    IsInShield() {
        return 0 < this.ShieldTime
    }
    GetSkillState() {
        return this.SkillState
    }
    GetRoleId() {
        return this.RoleId
    }
    GetEnergy() {
        return this.Energy
    }
    GetMaxEnergy() {
        return this.MaxEnergy
    }
    GetRolePos() {
        return this.RolePos
    }
    GetSpeedAttr() {
        return this.Speed
    }
    GetFloatEffPos() {
        return this.FloatEffPos.Set(this.RolePos.X, this.RolePos.Y + this.RoleSize.Y / 2 + this.BowlSize.Y), this
            .FloatEffPos
    }
    GetEnergyGetRate() {
        return this.EnergyGetRate
    }
    GetEnergySelfRecover() {
        return this.EnergySelfRecover
    }
    GetSkillReduceEnergy() {
        return this.SkillReduceEnergy
    }
    GetSkillReduceEnergyRateInterval() {
        return this.SkillReduceEnergyRateInterval
    }
    GetSkillReduceEnergyRate() {
        return this.SkillReduceEnergyRate
    }
    GetShieldTime() {
        return this.ShieldTime
    }
    GetAnimState() {
        return this.AnimState
    }
    GetRoleSize() {
        return this.RoleSize
    }
    GetBowlSize() {
        return this.BowlSize
    }
}
exports.DropCatchGameplayRole = DropCatchGameplayRole;
//# sourceMappingURL=DropCatchGameplayRole.js.map

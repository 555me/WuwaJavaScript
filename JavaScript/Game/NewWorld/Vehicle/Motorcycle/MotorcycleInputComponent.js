"use strict";
var __decorate = this && this.__decorate || function(t, i, s, e) {
    var h, n = arguments.length,
        r = n < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, e);
    else
        for (var o = t.length - 1; 0 <= o; o--)(h = t[o]) && (r = (n < 3 ? h(r) : 3 < n ? h(i, s, r) : h(i, s)) || r);
    return 3 < n && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleInputComponent = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    InputEnums_1 = require("../../../Input/InputEnums"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    VehicleInputComponent_1 = require("../Common/VehicleInputComponent"),
    ASSIST_INPUT_DATA_ASSET_PATH = "/Game/Aki/Character/Vehicle/Motor/Data/DA/DA_MotorAssistInputConfig.DA_MotorAssistInputConfig";
class AssistedInputInfo {
    constructor(t, i) {
        this.LastState = !1, this.CurrentTime = 0, this.hCc = !1, this.Z$f = !1, this.Duration = MathUtils_1.MathUtils.MaxFloat, this.TagList = [], this.SkillList = [], this.DebugText = "", this.TagComp = void 0, this.xNf = void 0, this.xNf = i, this.TagComp = t
    }
    InitConfig(t) {}
    UpdateAutoState() {
        return !1
    }
    SetAutoState(t) {
        t !== this.LastState && (this.LastState = t, this.UpdateAutoTag(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Input", 42, "[MotorInput] 切换输入辅助状态", ["Type", this.DebugText], ["Entity", this.TagComp?.Entity.Id], ["Running", t])
    }
    AddTimeAccumulation(t) {
        this.BNf() ? this.CurrentTime += t : this.ClearTimeAccumulation()
    }
    ClearTimeAccumulation() {
        this.CurrentTime = 0
    }
    ResetAutoState(t) {
        this.ClearTimeAccumulation(), this.SetAutoState(!1), t && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 42, "[MotorInput] 打断输入辅助", ["Type", this.DebugText], ["Entity", this.TagComp?.Entity.Id], ["context", t])
    }
    CheckTimeDuration() {
        return this.CurrentTime > this.Duration
    }
    GetCurrentTime() {
        return this.CurrentTime
    }
    GetDuration() {
        return this.Duration
    }
    BNf() {
        if (this.TagList && 0 < this.TagList.length)
            for (const t of this.TagList)
                if (this.TagComp?.HasTag(t)) return !1;
        return !0
    }
    CheckPermitSkill(t) {
        return this.SkillList.includes(t)
    }
    IsStartEnter() {
        return this.hCc
    }
    SetStartEnter(t) {
        this.hCc = t
    }
    IsIgnoreInput() {
        return this.Z$f
    }
    SetIgnoreInput(t) {
        this.Z$f = t
    }
    CheckGameplayTag() {
        return (this.TagComp?.HasTag(this.xNf) ?? !1) && this.BNf()
    }
    UpdateAutoTag(t) {
        t && !this.TagComp?.HasTag(this.xNf) && this.TagComp?.AddTag(this.xNf), !t && this.TagComp?.HasTag(this.xNf) && this.TagComp?.RemoveTag(this.xNf)
    }
}
class NitroBoostInfo extends AssistedInputInfo {
    constructor() {
        super(...arguments), this.DebugText = "氮气维持", this.kNf = !1
    }
    UpdateAutoState() {
        var t = this.GetSettingEnable() && this.CheckGameplayTag();
        return this.LastState && !t && this.ResetAutoState("不满足默认条件"), t
    }
    GetSettingEnable() {
        return ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.AutoNitrogenSettingEnable || this.kNf
    }
    InitConfig(i) {
        this.Duration = i.NitroBoostTime, this.kNf = i.DebugNitroBoost;
        for (let t = 0; t < i.ForbidNitroBoostTag.GameplayTags.Num(); t++) this.TagList.push(i.ForbidNitroBoostTag.GameplayTags.Get(t).TagId);
        for (let t = 0; t < i.NitroBoostSkill.Num(); t++) this.SkillList.push(i.NitroBoostSkill.Get(t))
    }
}
class HoldThrottleInfo extends AssistedInputInfo {
    constructor() {
        super(...arguments), this.DebugText = "油门维持", this.kNf = !1
    }
    UpdateAutoState() {
        var t = this.GetSettingEnable() && this.CheckGameplayTag();
        return this.LastState && !t && this.ResetAutoState("不满足默认条件"), t
    }
    GetSettingEnable() {
        return ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.AutoAcceleratorSettingEnable || this.kNf
    }
    InitConfig(i) {
        this.Duration = i.HoldThrottleTime, this.kNf = i.DebugHoldThrottle;
        for (let t = 0; t < i.ForbidHoldThrottleTag.GameplayTags.Num(); t++) this.TagList.push(i.ForbidHoldThrottleTag.GameplayTags.Get(t).TagId);
        for (let t = 0; t < i.HoldThrottleSkill.Num(); t++) this.SkillList.push(i.HoldThrottleSkill.Get(t))
    }
}
let MotorcycleInputComponent = class MotorcycleInputComponent extends VehicleInputComponent_1.VehicleInputComponent {
    constructor() {
        super(...arguments), this.Rhm = !1, this.qNf = Vector_1.Vector.Create(), this.ONf = void 0, this.GNf = void 0, this.MoveComp = void 0, this.AudioComp = void 0, this.LastInputSeconds = 0, this.TmpVector1 = Vector_1.Vector.Create(), this.MotorInputCache = Vector_1.Vector.Create(), this.PressingBackBraking = !1, this.PressingSprint = !1, this.InSprintInternal = !1, this.Mrm = !1, this.BanSprint = (t, i) => {
            var s = this.PerformComp?.Driver?.GetComponent(215);
            this.Mrm = s?.HasTag(1664561458) || (this.TagComp?.HasTag(-9258219) ?? !1), this.RefreshSprint()
        }, this.InBackBrakingInternal = !1, this.Erm = !1, this.BanDrift = (t, i) => {
            var s = this.PerformComp?.Driver?.GetComponent(215);
            this.Erm = s?.HasTag(952008256) || (this.TagComp?.HasTag(823224219) ?? !1), this.RefreshBackBraking()
        }, this.AirRotateInput = 0, this.yZf = new Map, this.SZf = new Map, this.MZf = new Map, this.FNf = !1, this.NNf = (t, i) => {}, this.NitroBoostChange = (t, i) => {
            this.RefreshSprint()
        }, this.BJe = (t, i, s) => {
            this.ONf?.CheckPermitSkill(i) || this.VNf("氮气维持，使用了技能" + i, !0, !1), this.GNf?.CheckPermitSkill(i) || this.VNf("油门维持，使用了技能" + i, !1, !0)
        }, this.Jze = () => {
            this.VNf("角色死亡")
        }, this.PMe = t => {
            var i;
            this.PressingSprint && (i = this.MZf.get(4)) && ControllerHolder_1.ControllerHolder.InputDistributeController?.InputAction(i, !1), this.PressingBackBraking && (i = this.MZf.get(2)) && ControllerHolder_1.ControllerHolder.InputDistributeController?.InputAction(i, !1)
        }, this.YC1 = t => {
            var i = ConfigManager_1.ConfigManager.UiViewConfig.GetUiShowConfig(t);
            i && !i.AllowAutoMotor && this.VNf("打开了UI" + t)
        }
    }
    get InSprint() {
        return this.InSprintInternal
    }
    set InSprint(t) {
        this.InSprintInternal !== t && ((this.InSprintInternal = t) ? this.TagComp?.AddTag(735065266) : this.TagComp?.RemoveTag(735065266))
    }
    RefreshSprint() {
        var t = this.q8f(),
            i = (this.PressingSprint || t) && !this.Mrm && !this.InBackBraking;
        this.AudioComp?.MotorNitroAccelerationFailure(this.Mrm, i, this.PressingSprint), this.InSprint !== i && Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 6, "1176311 Sprint", ["NewState", i], ["Pr", this.PressingSprint], ["As", t], ["Ban", this.Mrm], ["Bck", this.InBackBraking]), this.InSprint = i
    }
    get InBackBraking() {
        return this.InBackBrakingInternal
    }
    set InBackBraking(t) {
        this.InBackBrakingInternal !== t && (this.InBackBrakingInternal = t, this.MoveComp.BackBraking = t)
    }
    RefreshBackBraking() {
        this.InBackBraking = this.PressingBackBraking && !this.Erm, this.RefreshSprint()
    }
    OnEnterOrLeaveVehicle(t, i) {
        var s;
        super.OnEnterOrLeaveVehicle(t, i), t.IsDriver && (this.Rhm = i, s = t.PassengerEntity?.GetComponent(215), i ? this.O5a(t) : this.HNf(t), this.Mrm = s?.HasTag(1664561458) || (this.TagComp?.HasTag(-9258219) ?? !1), this.Erm = s?.HasTag(952008256) || (this.TagComp?.HasTag(823224219) ?? !1))
    }
    O5a(t) {
        t = t.PassengerEntity?.GetComponent(215);
        t?.ListenForTagAddOrRemove(1664561458, this.BanSprint), t?.ListenForTagAddOrRemove(952008256, this.BanDrift), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharUseSkill, this.BJe), t && (EventSystem_1.EventSystem.AddWithTarget(t.Entity, EventDefine_1.EEventName.CharUseSkill, this.BJe), EventSystem_1.EventSystem.AddWithTarget(t.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf, this.Jze)), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ForceReleaseInput, this.PMe)
    }
    HNf(t) {
        t = t.PassengerEntity?.GetComponent(215);
        this.PressingBackBraking = !1, this.PressingSprint = !1, this.InSprint = !1, this.InBackBraking = !1, t?.RemoveTagAddOrRemoveListener(1664561458, this.BanSprint), t?.RemoveTagAddOrRemoveListener(952008256, this.BanDrift), this.VNf("角色离开载具"), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharUseSkill, this.BJe), t && (EventSystem_1.EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName.CharUseSkill, this.BJe), EventSystem_1.EventSystem.RemoveWithTarget(t.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf, this.Jze)), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ForceReleaseInput, this.PMe)
    }
    OnStart() {
        return super.OnStart(), this.MoveComp = this.Entity.GetComponent(265), this.AudioComp = this.Entity.GetComponent(297), this.TagComp?.ListenForTagAddOrRemove(-9258219, this.BanSprint), this.TagComp?.ListenForTagAddOrRemove(823224219, this.BanDrift), this.TagComp?.ListenForTagAddOrRemove(285518931, this.NNf), this.TagComp?.ListenForTagAddOrRemove(-904464547, this.NitroBoostChange), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView, this.YC1), this.jNf(), this.EZf(), !0
    }
    OnEnd() {
        return super.OnEnd(), this.TagComp?.RemoveTagAddOrRemoveListener(-9258219, this.BanSprint), this.TagComp?.RemoveTagAddOrRemoveListener(823224219, this.BanDrift), this.TagComp?.RemoveTagAddOrRemoveListener(285518931, this.NNf), this.TagComp?.RemoveTagAddOrRemoveListener(-904464547, this.NitroBoostChange), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView, this.YC1), !0
    }
    OnDisable(t) {
        this.AirRotateInput = 0
    }
    OnTick(t) {
        super.OnTick(t), this.MoveVectorCache.IsNearlyZero() && !this.InSprint && !this.InBackBraking || (this.LastInputSeconds = Time_1.Time.NowSeconds), this.$Nf(t)
    }
    UpdateVehicleInputDirectAndFacing() {
        Info_1.Info.IsInTouch() ? (this.UpdateMoveCache(), this.InputAdjusted(this.MotorInputCache)) : (this.GetMoveVector(this.MotorInputCache), this.MotorInputCache.X = MathUtils_1.MathUtils.Clamp(this.MotorInputCache.X, -1, 1), this.MotorInputCache.Y = MathUtils_1.MathUtils.Clamp(this.MotorInputCache.Y, -1, 1)), this.qNf.DeepCopy(this.MotorInputCache), (this.GNf?.UpdateAutoState() || this.ONf?.UpdateAutoState()) && (this.MotorInputCache.X = 1), this.WNf() && (this.PressingBackBraking || this.MoveComp?.DriftingState) && (this.MotorInputCache.X = 1), this.ActorComp.SetInputDirect(this.MotorInputCache), this.SetInputFacingFromInputDirect()
    }
    SetInputFacingFromInputDirect(t = 0) {
        this.ActorComp.SetInputFacing(this.ActorComp.ActorForwardProxy)
    }
    InputAdjusted(t) {
        this.TmpVector1.DeepCopy(this.MoveVectorCache), (this.PerformComp?.Driver?.GetComponent(215)?.HasTag(275316259) || this.TagComp?.HasTag(-1203255164)) && (this.TmpVector1.X = Math.max(0, this.TmpVector1.X));
        var i = this.TmpVector1.Size();
        i <= MathUtils_1.MathUtils.KindaSmallNumber ? t.DeepCopy(this.TmpVector1) : this.TmpVector1.Multiply(i / Math.max(Math.abs(this.TmpVector1.X), Math.abs(this.TmpVector1.Y)), t)
    }
    ExecuteInputCommand(t, i) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 67, "[MotorcycleInputComponent.ExecuteInputCommand]执行指令", ["action", t.Action], ["commandType", t.Command.CommandType], ["commandValue", t.Command.IntValue], ["eventId", t.Id]);
        var s = t.Command;
        switch (s.CommandType) {
            case 4:
                this.ExecuteSprint(s);
                break;
            case 2:
                this.ExecuteJump(s);
                break;
            case 1:
                this.ExecuteSkill(s);
                break;
            case 8:
                this.ExecuteSwitchWalk(s)
        }
    }
    ExecuteSprint(t) {
        this.PressingSprint = !!t.IntValue, this.RefreshSprint()
    }
    ExecuteJump(t) {
        this.PressingBackBraking = !!t.IntValue, this.RefreshBackBraking()
    }
    ExecuteSkill(t) {
        var i;
        this.LastInputSeconds = Time_1.Time.NowSeconds, 210012 === t.IntValue ? (i = this.Entity.GetComponent(246))?.Driver && i.TryLeave(i.Driver) : this.WZo(t.IntValue)
    }
    ExecuteSwitchWalk(t) {
        this.AirRotateInput = t.IntValue ? 1 : 0, Log_1.Log.CheckWarn() && Log_1.Log.Warn("Test", 6, "ExecuteSwitchWalk", ["AirRotateInput", this.AirRotateInput])
    }
    WZo(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Test", 6, "Motor BeginSkill", ["SkillId", t]), this.Entity.GetComponent(40).BeginSkill(t, {
            Reason: "FishingBoatInputComponent.ExecuteSkill"
        })
    }
    ForceRefreshBraking() {
        this.InBackBraking = !this.InBackBraking, this.InBackBraking = !this.InBackBraking, this.RefreshSprint()
    }
    OnAddBlockAction(t) {
        t === InputEnums_1.EInputAction.跳跃 ? this.PressingBackBraking && (this.PressingBackBraking = !1, this.RefreshBackBraking()) : t === InputEnums_1.EInputAction.闪避 && this.PressingSprint && (this.PressingSprint = !1, this.RefreshSprint())
    }
    IsEnableExecuteCommandImmediately() {
        return !0
    }
    GetImmediateInputCommands(i) {
        if (0 !== i.length) {
            this.yZf.clear(), this.SZf.clear();
            var s = [];
            let t = -1;
            for (const r of i) {
                var e, h = r.Command.CommandType,
                    n = this.yZf.get(h);
                void 0 !== n ? (e = this.QueryCommandPriority(r.Command) ?? -1) > (this.SZf.get(h) ?? -1) && (s[n] = r, this.SZf.set(h, e)) : -1 < (n = this.QueryCommandPriority(r.Command) ?? -1) && (s.push(r), this.yZf.set(h, ++t), this.SZf.set(h, n))
            }
            return s
        }
    }
    QuerySkillPriority() {
        return 2
    }
    QueryCommandPriority(t) {
        var i = this.MZf.get(t.CommandType);
        if (void 0 !== i) {
            var i = ModelManager_1.ModelManager.InputModel?.GetInputData(3).GetActionNameByInputAction(i);
            if (i) return i = ModelManager_1.ModelManager.InputDistributeModel.IsActionInPress(i), 1 === t.IntValue && i || 0 === t.IntValue ? 1 : -1
        }
    }
    EZf() {
        this.MZf.set(2, InputEnums_1.EInputAction.跳跃), this.MZf.set(4, InputEnums_1.EInputAction.闪避), this.MZf.set(8, InputEnums_1.EInputAction.走跑切换)
    }
    jNf() {
        ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_MotorAssistInputConfig_C", () => {
            ResourceSystem_1.ResourceSystem.LoadAsync(ASSIST_INPUT_DATA_ASSET_PATH, UE.BP_MotorAssistInputConfig_C, t => {
                t && this.TagComp && (this.FNf = t.DebugAssistDrift, this.GNf = new HoldThrottleInfo(this.TagComp, 285518931), this.GNf.InitConfig(t), this.ONf = new NitroBoostInfo(this.TagComp, -904464547), this.ONf.InitConfig(t))
            })
        })
    }
    WNf() {
        return ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.DriftAcceleratorSettingEnable || this.FNf
    }
    VNf(t, i = !0, s = !0) {
        i && (this.ONf?.UpdateAutoState() ? this.ONf?.ResetAutoState(t) : this.ONf?.ClearTimeAccumulation()), s && (this.GNf?.UpdateAutoState() ? this.GNf?.ResetAutoState(t) : this.GNf?.ClearTimeAccumulation())
    }
    $Nf(t) {
        this.QNf(t), this.KNf(t)
    }
    QNf(t) {
        var i = this.ONf?.GetSettingEnable(),
            s = !this.Mrm && !this.InBackBraking,
            e = 0 <= this.qNf.X,
            i = i && s && e && this.Rhm;
        this.ONf?.UpdateAutoState() ? i || this.VNf("氮气维持，不在冲刺或刹车", !0, !1) : (s = this.ONf?.IsIgnoreInput(), this.InSprint && i && !s ? (this.ONf?.AddTimeAccumulation(t), this.ONf?.CheckTimeDuration() && (this.ONf?.SetStartEnter(!0), this.ONf?.SetAutoState(!0))) : (!this.PressingSprint && s && this.ONf?.SetIgnoreInput(!1), this.ONf?.ClearTimeAccumulation()))
    }
    KNf(t) {
        var i = this.GNf?.GetSettingEnable(),
            s = 0 < this.MoveComp.Speed,
            e = 0 < this.qNf.X,
            i = i && s && e && this.Rhm;
        if (this.GNf?.UpdateAutoState()) return s = this.GNf?.IsStartEnter(), this.qNf.X < 0 ? void this.VNf("油门维持，不在移动或刹车") : 0 === this.qNf.X && s ? void this.GNf?.SetStartEnter(!1) : void(!s && e && (this.VNf("给了新的油门，退出油门维持"), this.GNf?.SetIgnoreInput(!0)));
        s = this.GNf?.IsIgnoreInput();
        i && !s ? (this.GNf?.AddTimeAccumulation(t), this.GNf?.CheckTimeDuration() && (this.GNf?.SetStartEnter(!0), this.GNf?.SetAutoState(!0))) : (!e && s && this.GNf?.SetIgnoreInput(!1), this.GNf?.ClearTimeAccumulation())
    }
    q8f() {
        var t = this.ONf?.UpdateAutoState() ?? !1;
        if (t) {
            if (this.PressingSprint && !this.ONf?.IsStartEnter()) return this.VNf("氮气维持被新输入打断", !0, !1), this.ONf?.SetIgnoreInput(!0), !1;
            this.PressingSprint || this.ONf?.SetStartEnter(!1)
        }
        return t
    }
    GetNitroBoostInfo() {
        return this.ONf
    }
    GetHoldThrottleInfo() {
        return this.GNf
    }
    ExternalResetAssistInput(t, i = !0, s = !0) {
        this.VNf(t, i, s)
    }
};
MotorcycleInputComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(264)], MotorcycleInputComponent), exports.MotorcycleInputComponent = MotorcycleInputComponent;
//# sourceMappingURL=MotorcycleInputComponent.js.map
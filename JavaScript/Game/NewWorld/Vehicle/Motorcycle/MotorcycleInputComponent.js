"use strict";
var MotorcycleInputComponent_1, __decorate = this && this.__decorate || function (t, i, s, e) {
    var h, n = arguments.length,
        r = n < 3 ? i : null === e ? e = Object.getOwnPropertyDescriptor(i, s) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, s, e);
    else
        for (var o = t.length - 1; 0 <= o; o--)(h = t[o]) && (r = (n < 3 ? h(r) : 3 < n ? h(i, s, r) : h(i, s)) ||
            r);
    return 3 < n && r && Object.defineProperty(i, s, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleInputComponent = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    MathCommon_1 = require("../../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    GameSettingsDefine_1 = require("../../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../../GameSettings/GameSettingsManager"),
    InputEnums_1 = require("../../../Input/InputEnums"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    VehicleInputComponent_1 = require("../Common/VehicleInputComponent"),
    ASSIST_INPUT_DATA_ASSET_PATH =
    "/Game/Aki/Character/Vehicle/Motor/Data/DA/DA_MotorAssistInputConfig.DA_MotorAssistInputConfig";
class AssistedInputInfo {
    constructor(t, i) {
        this.LastState = !1, this.CurrentTime = 0, this.hCc = !1, this.kog = !1, this.Duration = MathUtils_1
            .MathUtils.MaxFloat, this.TagList = [], this.SkillList = [], this.DebugText = "", this.TagComp = void 0,
            this.vHf = void 0, this.vHf = i, this.TagComp = t
    }
    InitConfig(t) {}
    UpdateAutoState() {
        return !1
    }
    SetAutoState(t) {
        t !== this.LastState && (this.LastState = t, this.UpdateAutoTag(t), Log_1.Log.CheckDebug()) && Log_1.Log
            .Debug("Input", 42, "[MotorInput] 切换输入辅助状态", ["Type", this.DebugText], ["Entity", this.TagComp?.Entity
                .Id
            ], ["Running", t])
    }
    AddTimeAccumulation(t) {
        this.yHf() ? this.CurrentTime += t : this.ClearTimeAccumulation()
    }
    ClearTimeAccumulation() {
        this.CurrentTime = 0
    }
    ResetAutoState(t) {
        this.ClearTimeAccumulation(), this.SetAutoState(!1), t && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input",
            42, "[MotorInput] 打断输入辅助", ["Type", this.DebugText], ["Entity", this.TagComp?.Entity.Id], [
                "context", t
            ])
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
    yHf() {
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
        return this.kog
    }
    SetIgnoreInput(t) {
        this.kog = t
    }
    CheckGameplayTag() {
        return (this.TagComp?.HasTag(this.vHf) ?? !1) && this.yHf()
    }
    UpdateAutoTag(t) {
        t && !this.TagComp?.HasTag(this.vHf) && this.TagComp?.AddTag(this.vHf), !t && this.TagComp?.HasTag(this
            .vHf) && this.TagComp?.RemoveTag(this.vHf)
    }
}
class NitroBoostInfo extends AssistedInputInfo {
    constructor() {
        super(...arguments), this.DebugText = "氮气维持", this.SHf = !1
    }
    UpdateAutoState() {
        var t = this.GetSettingEnable() && this.CheckGameplayTag();
        return this.LastState && !t && this.ResetAutoState("不满足默认条件"), t
    }
    GetSettingEnable() {
        return ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.AutoNitrogenSettingEnable || this.SHf
    }
    InitConfig(i) {
        this.Duration = i.NitroBoostTime, this.SHf = i.DebugNitroBoost;
        for (let t = 0; t < i.ForbidNitroBoostTag.GameplayTags.Num(); t++) this.TagList.push(i.ForbidNitroBoostTag
            .GameplayTags.Get(t)
            .TagId);
        for (let t = 0; t < i.NitroBoostSkill.Num(); t++) this.SkillList.push(i.NitroBoostSkill.Get(t))
    }
}
class HoldThrottleInfo extends AssistedInputInfo {
    constructor() {
        super(...arguments), this.DebugText = "油门维持", this.SHf = !1
    }
    UpdateAutoState() {
        var t = this.GetSettingEnable() && this.CheckGameplayTag();
        return this.LastState && !t && this.ResetAutoState("不满足默认条件"), t
    }
    GetSettingEnable() {
        return ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.AutoAcceleratorSettingEnable || this.SHf
    }
    InitConfig(i) {
        this.Duration = i.HoldThrottleTime, this.SHf = i.DebugHoldThrottle;
        for (let t = 0; t < i.ForbidHoldThrottleTag.GameplayTags.Num(); t++) this.TagList.push(i
            .ForbidHoldThrottleTag.GameplayTags.Get(t)
            .TagId);
        for (let t = 0; t < i.HoldThrottleSkill.Num(); t++) this.SkillList.push(i.HoldThrottleSkill.Get(t))
    }
}
let MotorcycleInputComponent = MotorcycleInputComponent_1 =
    class MotorcycleInputComponent extends VehicleInputComponent_1.VehicleInputComponent {
        constructor() {
            super(...arguments), this.Rhm = !1, this.MHf = Vector_1.Vector.Create(), this.EHf = void 0, this.IHf =
                void 0, this.MoveComp = void 0, this.AudioComp = void 0, this.LastInputSeconds = 0, this
                .TmpVector1 = Vector_1.Vector.Create(), this.MotorInputCache = Vector_1.Vector.Create(), this
                .PressingBackBraking = !1, this.PressingSprint = !1, this.InSprintInternal = !1, this.Mrm = !1, this
                .BanSprint = () => {
                    var t = this.PerformComp?.Driver?.GetComponent(221);
                    this.Mrm = t?.HasTag(1664561458) || (this.TagComp?.HasTag(-9258219) ?? !1), this.RefreshSprint()
                }, this.InBackBrakingInternal = !1, this.Erm = !1, this.BanDrift = () => {
                    var t = this.PerformComp?.Driver?.GetComponent(221);
                    this.Erm = t?.HasTag(952008256) || (this.TagComp?.HasTag(823224219) ?? !1) || (this.TagComp
                        ?.HasTag(-1809415382) ?? !1), this.RefreshBackBraking()
                }, this.OnSoarChanged = (t, i) => {
                    this.InSprint && (i ? (this.TagComp.RemoveTag(735065266), this.TagComp.AddTag(-836971346)) : (
                        this.TagComp.RemoveTag(-836971346), this.TagComp.AddTag(735065266)))
                }, this.F7g = 60, this.N7g = 120, this.WfC = !0, this.AirRotateInput = 0, this.vyg = new Map, this
                .yyg = new Map, this.Syg = new Map, this.THf = !1, this.bHf = (t, i) => {}, this.NitroBoostChange =
                (t, i) => {
                    this.RefreshSprint()
                }, this.BJe = (t, i, s) => {
                    this.EHf?.CheckPermitSkill(i) || this.RHf("氮气维持，使用了技能" + i, !0, !1), this.IHf?.CheckPermitSkill(
                        i) || this.RHf("油门维持，使用了技能" + i, !1, !0)
                }, this.Jze = () => {
                    this.RHf("角色死亡")
                }, this.PMe = t => {
                    var i;
                    this.PressingSprint && (i = this.Syg.get(4)) && ControllerHolder_1.ControllerHolder
                        .InputDistributeController?.InputAction(i, !1), this.PressingBackBraking && (i = this.Syg
                            .get(2)) && ControllerHolder_1.ControllerHolder.InputDistributeController?.InputAction(
                            i, !1)
                }, this.YC1 = t => {
                    var i = ConfigManager_1.ConfigManager.UiViewConfig.GetUiShowConfig(t);
                    i && !i.AllowAutoMotor && this.RHf("打开了UI" + t)
                }
        }
        get InSprint() {
            return this.InSprintInternal
        }
        set InSprint(t) {
            var i;
            this.InSprintInternal !== t && (this.InSprintInternal = t, i = this.TagComp?.HasTag(-1809415382) ? -
                836971346 : 735065266, t ? this.TagComp.AddTag(i) : this.TagComp.RemoveTag(i))
        }
        RefreshSprint() {
            var t = this.KYf(),
                i = (this.PressingSprint || t) && !this.Mrm && !this.InBackBraking;
            this.AudioComp?.MotorNitroAccelerationFailure(this.Mrm, i, this.PressingSprint), this.InSprint !== i &&
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 6, "1176311 Sprint", ["NewState", i], ["Pr", this
                    .PressingSprint
                ], ["As", t], ["Ban", this.Mrm], ["Bck", this.InBackBraking]), this.InSprint = i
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
            super.OnEnterOrLeaveVehicle(t, i), t.IsDriver && ((this.Rhm = i) ? this.O5a(t) : this.LHf(t), this
                .BanSprint(), this.BanDrift())
        }
        O5a(t) {
            t = t.PassengerEntity?.GetComponent(221);
            t?.ListenForTagAddOrRemove(1664561458, this.BanSprint), t?.ListenForTagAddOrRemove(952008256, this
                .BanDrift), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName
                .CharUseSkill, this.BJe), t && (EventSystem_1.EventSystem.AddWithTarget(t.Entity, EventDefine_1
                .EEventName.CharUseSkill, this.BJe), EventSystem_1.EventSystem.AddWithTarget(t.Entity,
                EventDefine_1.EEventName.CharOnRoleDeadTargetSelf, this.Jze)), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.ForceReleaseInput, this.PMe)
        }
        LHf(t) {
            t = t.PassengerEntity?.GetComponent(221);
            this.PressingBackBraking = !1, this.PressingSprint = !1, this.InSprint = !1, this.InBackBraking = !1, t
                ?.RemoveTagAddOrRemoveListener(1664561458, this.BanSprint), t?.RemoveTagAddOrRemoveListener(
                    952008256, this.BanDrift), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1
                    .EEventName.CharUseSkill, this.BJe), t && (EventSystem_1.EventSystem.RemoveWithTarget(t.Entity,
                        EventDefine_1.EEventName.CharUseSkill, this.BJe), EventSystem_1.EventSystem
                    .RemoveWithTarget(t.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf, this.Jze)),
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ForceReleaseInput, this.PMe)
        }
        OnStart() {
            return super.OnStart(), this.MoveComp = this.Entity.GetComponent(269), this.AudioComp = this.Entity
                .GetComponent(307), this.TagComp?.ListenForTagAddOrRemove(-9258219, this.BanSprint), this.TagComp
                ?.ListenForTagAddOrRemove(823224219, this.BanDrift), this.TagComp?.ListenForTagAddOrRemove(-
                    1809415382, this.BanDrift), this.TagComp?.ListenForTagAddOrRemove(-1809415382, this
                    .OnSoarChanged), this.TagComp?.ListenForTagAddOrRemove(285518931, this.bHf), this.TagComp
                ?.ListenForTagAddOrRemove(-904464547, this.NitroBoostChange), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OpenView, this.YC1), this.wHf(), this.Myg(), this.F7g =
                CommonParamById_1.configCommonParamById.GetFloatConfig("MotorJoyStickAngle1") ?? this.F7g, this
                .N7g = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorJoyStickAngle2") ?? this.N7g, !0
        }
        OnEnd() {
            return super.OnEnd(), this.TagComp?.RemoveTagAddOrRemoveListener(-9258219, this.BanSprint), this.TagComp
                ?.RemoveTagAddOrRemoveListener(823224219, this.BanDrift), this.TagComp
                ?.RemoveTagAddOrRemoveListener(-1809415382, this.BanDrift), this.TagComp
                ?.RemoveTagAddOrRemoveListener(-1809415382, this.OnSoarChanged), this.TagComp
                ?.RemoveTagAddOrRemoveListener(285518931, this.bHf), this.TagComp?.RemoveTagAddOrRemoveListener(-
                    904464547, this.NitroBoostChange), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OpenView, this.YC1), !0
        }
        OnDisable(t) {
            this.AirRotateInput = 0
        }
        OnTick(t) {
            super.OnTick(t), this.MoveVectorCache.IsNearlyZero() && !this.InSprint && !this.InBackBraking || (this
                .LastInputSeconds = Time_1.Time.NowSeconds), this.PHf(t)
        }
        UpdateVehicleInputDirectAndFacing() {
            var t = this.ActorComp;
            Info_1.Info.IsInTouch() ? (this.GetMoveVector(this.MotorInputCache), this.InputAdjustedTouch(this
                    .MotorInputCache)) : (this.GetMoveVector(this.MotorInputCache), this.MotorInputCache.X =
                    MathUtils_1.MathUtils.Clamp(this.MotorInputCache.X, -1, 1), this.MotorInputCache.Y = MathUtils_1
                    .MathUtils.Clamp(this.MotorInputCache.Y, -1, 1)), t.SetAirRotateInput(this.MotorInputCache), !
                Info_1.Info.IsPcInputModel() || Info_1.Info.IsInTouch() || Info_1.Info.IsInGamepad() || 5 === this
                .MoveComp.MotorSubState || (this.TmpVector1.DeepCopy(t.AirRotateInputProxy), this.TmpVector1.X =
                    Math.min(0, this.TmpVector1.X) + this.AirRotateInput, t.SetAirRotateInput(this.TmpVector1)),
                5 === this.MoveComp.MotorSubState && 1 === GameSettingsManager_1.GameSettingsManager
                .GetCurrentValue(GameSettingsDefine_1.EFunction.MotorFlyControlMode) && (this.TmpVector1.DeepCopy(t
                    .AirRotateInputProxy), this.TmpVector1.X = -this.TmpVector1.X, t.SetAirRotateInput(this
                    .TmpVector1)), this.MHf.DeepCopy(this.MotorInputCache), (this.IHf?.UpdateAutoState() || this.EHf
                    ?.UpdateAutoState()) && (this.MotorInputCache.X = 1), this.AHf() && (this.PressingBackBraking ||
                    this.MoveComp?.DriftingState) && (this.MotorInputCache.X = 1), this.ActorComp.SetInputDirect(
                    this.MotorInputCache), this.SetInputFacingFromInputDirect()
        }
        SetInputFacingFromInputDirect(t = 0) {
            this.ActorComp.SetInputFacing(this.ActorComp.ActorForwardProxy)
        }
        InputAdjustedTouch(t) {
            ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.GetIsRoundJoystick() ? 5 !== this.MoveComp
                .MotorSubState ? this.WfC = MotorcycleInputComponent_1.ConvertPolarInput(this.MoveVectorCache, this
                    .TmpVector1, this.F7g, this.N7g, this.WfC) : MotorcycleInputComponent_1
                .ConvertCycleInputToSquared(this.MotorInputCache, this.TmpVector1) : (this.TmpVector1.X =
                    MathUtils_1.MathUtils.Clamp(this.MotorInputCache.X, -1, 1), this.TmpVector1.Y = MathUtils_1
                    .MathUtils.Clamp(this.MotorInputCache.Y, -1, 1)), (this.PerformComp?.Driver?.GetComponent(221)
                    ?.HasTag(275316259) || this.TagComp?.HasTag(-1203255164)) && (this.TmpVector1.X = Math.max(0,
                    this.TmpVector1.X)), t.DeepCopy(this.TmpVector1)
        }
        ExecuteInputCommand(t, i) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 67,
                "[MotorcycleInputComponent.ExecuteInputCommand]执行指令", ["action", t.Action], ["commandType", t
                    .Command.CommandType
                ], ["commandValue", t.Command.IntValue], ["eventId", t.Id]);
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
            this.PressingBackBraking = !!t.IntValue, this.RefreshBackBraking(), t.IntValue && this.MoveComp
                ?.SwitchAirMode()
        }
        ExecuteSkill(t) {
            var i;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Test", 67,
                    "[MotorcycleInputComponent.ExecuteSkill] ExecuteSkill", ["SkillId", t.IntValue]), this
                .LastInputSeconds = Time_1.Time.NowSeconds, 210012 === t.IntValue ? (i = this.Entity.GetComponent(
                    250))
                ?.Driver && i.TryLeave(i.Driver) : this.WZo(t.IntValue)
        }
        ExecuteSwitchWalk(t) {
            this.AirRotateInput = t.IntValue ? 1 : 0
        }
        WZo(t) {
            this.Entity.GetComponent(44)
                .BeginSkill(t, {
                    Reason: "MotorInputComponent.ExecuteSkill"
                })
        }
        ForceRefreshBraking() {
            this.InBackBraking = !this.InBackBraking, this.InBackBraking = !this.InBackBraking, this.RefreshSprint()
        }
        OnAddBlockAction(t) {
            t === InputEnums_1.EInputAction.跳跃 ? this.PressingBackBraking && (this.PressingBackBraking = !1, this
                .RefreshBackBraking()) : t === InputEnums_1.EInputAction.闪避 && this.PressingSprint && (this
                .PressingSprint = !1, this.RefreshSprint())
        }
        IsEnableExecuteCommandImmediately() {
            return !0
        }
        GetImmediateInputCommands(i) {
            if (0 !== i.length) {
                this.vyg.clear(), this.yyg.clear();
                var s = [];
                let t = -1;
                for (const r of i) {
                    var e, h = r.Command.CommandType,
                        n = this.vyg.get(h);
                    void 0 !== n ? (e = this.QueryCommandPriority(r.Command) ?? -1) > (this.yyg.get(h) ?? -1) && (s[
                        n] = r, this.yyg.set(h, e)) : -1 < (n = this.QueryCommandPriority(r.Command) ?? -1) && (
                        s.push(r), this.vyg.set(h, ++t), this.yyg.set(h, n))
                }
                return s
            }
        }
        QuerySkillPriority() {
            return 2
        }
        QueryCommandPriority(t) {
            var i = this.Syg.get(t.CommandType);
            if (void 0 !== i) {
                var i = ModelManager_1.ModelManager.InputModel?.GetInputData(3)
                    .GetActionNameByInputAction(i);
                if (i) return i = ModelManager_1.ModelManager.InputDistributeModel.IsActionInPress(i), 1 === t
                    .IntValue && i || 0 === t.IntValue ? 1 : -1
            }
        }
        Myg() {
            this.Syg.set(2, InputEnums_1.EInputAction.跳跃), this.Syg.set(4, InputEnums_1.EInputAction.闪避), this.Syg
                .set(8, InputEnums_1.EInputAction.走跑切换)
        }
        wHf() {
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_MotorAssistInputConfig_C", () => {
                ResourceSystem_1.ResourceSystem.LoadAsync(ASSIST_INPUT_DATA_ASSET_PATH, UE
                    .BP_MotorAssistInputConfig_C, t => {
                        t && this.TagComp && (this.THf = t.DebugAssistDrift, this.IHf =
                            new HoldThrottleInfo(this.TagComp, 285518931), this.IHf.InitConfig(t),
                            this.EHf = new NitroBoostInfo(this.TagComp, -904464547), this.EHf
                            .InitConfig(t))
                    })
            })
        }
        AHf() {
            return ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.DriftAcceleratorSettingEnable || this
                .THf
        }
        RHf(t, i = !0, s = !0) {
            i && (this.EHf?.UpdateAutoState() ? this.EHf?.ResetAutoState(t) : this.EHf?.ClearTimeAccumulation()),
                s && (this.IHf?.UpdateAutoState() ? this.IHf?.ResetAutoState(t) : this.IHf?.ClearTimeAccumulation())
        }
        PHf(t) {
            this.Rhm ? (this.DHf(t), this.UHf(t)) : this.RHf("角色离开载具")
        }
        DHf(t) {
            var i = this.EHf?.GetSettingEnable(),
                s = !this.Mrm && !this.InBackBraking,
                e = 0 <= this.MHf.X,
                h = this.TagComp?.HasTag(-1809415382) ?? !1,
                i = i && s && (h || e) && this.Rhm;
            this.EHf?.UpdateAutoState() ? i || this.RHf("氮气维持，不在冲刺或刹车", !0, !1) : (s = this.EHf?.IsIgnoreInput(),
                this.InSprint && i && !s ? (this.EHf?.AddTimeAccumulation(t), this.EHf?.CheckTimeDuration() && (
                    this.EHf?.SetStartEnter(!0), this.EHf?.SetAutoState(!0))) : (!this.PressingSprint && s &&
                    this.EHf?.SetIgnoreInput(!1), this.EHf?.ClearTimeAccumulation()))
        }
        UHf(t) {
            var i = this.IHf?.GetSettingEnable(),
                s = 0 < this.MoveComp.Speed,
                e = 0 < this.MHf.X,
                i = i && s && e && this.Rhm,
                s = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.GetIsRoundJoystick();
            if (this.IHf?.UpdateAutoState()) return h = this.IHf?.IsStartEnter(), this.MHf.X < 0 ? void this.RHf(
                "油门维持，不在移动或刹车") : 0 === this.MHf.X && h ? void this.IHf?.SetStartEnter(!1) : void(h || !e ||
                s || (this.RHf("给了新的油门，退出油门维持"), this.IHf?.SetIgnoreInput(!0)));
            var h = this.IHf?.IsIgnoreInput();
            i && !h ? (this.IHf?.AddTimeAccumulation(t), this.IHf?.CheckTimeDuration() && (this.IHf?.SetStartEnter(!
                0), this.IHf?.SetAutoState(!0))) : (!e && h && this.IHf?.SetIgnoreInput(!1), this.IHf
                ?.ClearTimeAccumulation())
        }
        KYf() {
            var t = this.EHf?.UpdateAutoState() ?? !1;
            if (t) {
                if (this.PressingSprint && !this.EHf?.IsStartEnter()) return this.RHf("氮气维持被新输入打断", !0, !1), this
                    .EHf?.SetIgnoreInput(!0), !1;
                this.PressingSprint || this.EHf?.SetStartEnter(!1)
            }
            return t
        }
        GetNitroBoostInfo() {
            return this.EHf
        }
        GetHoldThrottleInfo() {
            return this.IHf
        }
        ExternalResetAssistInput(t, i = !0, s = !0) {
            this.RHf(t, i, s)
        }
        static ConvertCycleInputToSquared(t, i) {
            var s = t.Size();
            s <= MathUtils_1.MathUtils.KindaSmallNumber ? i.DeepCopy(t) : t.Multiply(s / Math.max(Math.abs(t.X),
                Math.abs(t.Y)), i)
        }
        static ConvertPolarInput(t, i, s, e, h) {
            var n, r;
            return t.IsNearlyZero() ? (i.Reset(), !0) : (r = Rotator_1.Rotator.NormalizeAxis(Math.atan2(t.Y, t.X) *
                MathUtils_1.MathUtils.RadToDeg), n = Math.abs(r), r = Math.sign(r), n < s ? (i.X = t.Size(),
                i.Y = r * (n / s), !0) : n < e ? (i.X = t.Size() * (h ? 1 : -1), i.Y = r, h) : (i.X = -t
                .Size(), i.Y = r * ((MathCommon_1.MathCommon.FlatAngle - n) / (MathCommon_1.MathCommon
                    .FlatAngle - e)), !1))
        }
    };
MotorcycleInputComponent = MotorcycleInputComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(268)],
    MotorcycleInputComponent), exports.MotorcycleInputComponent = MotorcycleInputComponent;
//# sourceMappingURL=MotorcycleInputComponent.js.map

"use strict";
var VehicleInputComponent_1, __decorate = this && this.__decorate || function (t, e, i, n) {
    var s, h = arguments.length,
        o = h < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, i, n);
    else
        for (var r = t.length - 1; 0 <= r; r--)(s = t[r]) && (o = (h < 3 ? s(o) : 3 < h ? s(e, i, o) : s(e, i)) ||
            o);
    return 3 < h && o && Object.defineProperty(e, i, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleInputComponent = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Quat_1 = require("../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    CameraUtility_1 = require("../../../Camera/CameraUtility"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    InputController_1 = require("../../../Input/InputController"),
    InputEnums_1 = require("../../../Input/InputEnums"),
    InputFilter_1 = require("../../../Input/InputFilter"),
    InputFilterManager_1 = require("../../../Input/InputFilterManager"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    CharacterInputComponent_1 = require("../../Character/Common/Component/CharacterInputComponent"),
    ZERO_TIME = 0,
    NULL_CONFIG_TIME = -1,
    INVALID_PRIORITY = -1,
    INVALID_PRIORITY_INDEX = -1,
    INVALID_INPUT_TIME = -1,
    MOVE_VECTOR_CACHE_TIME = 100;
let VehicleInputComponent = VehicleInputComponent_1 = class VehicleInputComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.Bhh = void 0, this.ActorComp = void 0, this.PerformComp = void 0, this
                .TagComp = void 0, this.MoveDirectionDistanceMin = 0, this.MoveDirectionDistanceMax = 0, this
                .MovementDirectionAngleThreshold = 0, this.InputEvents = new Array, this.InputCaches = new Array,
                this.AxisValues = new Map, this.NextFrameClear = !1, this.InputGroup = void 0, this.HoldConfigs =
                new Map, this.CacheTimes = new Map, this.MoveVectorCache = Vector_1.Vector.Create(), this
                .MoveDirectionCache = Vector_1.Vector.Create(), this.WorldMoveDirectionCache = Vector_1.Vector
                .Create(), this.LastMovementInputTime = INVALID_INPUT_TIME, this.TagEventJump = void 0, this
                .TagEventClimb = void 0, this.TagEventAttack = void 0, this.TagEventDodge = void 0, this
                .TagEventSkill = void 0, this.TagEventVision1 = void 0, this.TagEventUltimateSkill = void 0, this
                .TagEventVision2 = void 0, this.TagEventLock = void 0, this.TagEventAim = void 0, this
                .TagEventMove = void 0, this.PassengerInputForbidTagArray = new Array, this.TempVector = Vector_1
                .Vector.Create(), this.TempRotator = Rotator_1.Rotator.Create(), this.TempQuat = Quat_1.Quat
                .Create(), this.TempQuat2 = Quat_1.Quat.Create(), this.VehicleType = "Gongduola", this
                .IsEnableLongPressLeave = !1, this.LongPressLeaveCondition = !1, this.InvalidHoldTime = 0, this
                .ForwardInputCurve = void 0, this.pyg = 0, this.gPm = t => {
                    this.IsEnableLongPressLeave && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .SkillLongPressEnd, t)
                }, this.CPm = t => {
                    this.IsEnableLongPressLeave && (this.LongPressLeaveCondition = !0, this.InvalidHoldTime = 0,
                        this.CheckIfCanLeave()) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .SkillLongPressStart, t)
                }, this.W$a = new Set, this.OnEnterVehicle = t => {
                    var e;
                    t.IsRolePassenger(!0) && (this.RegisterInputHandler(), this.SetVehicleRelatedInputEnable(t
                            .PassengerEntity, !1), this.SetVehicleType(t.VehicleType), t.IsDriver || (this
                            .SetVehicleRelatedInputEnable(this.Entity, !1), (e = this.Entity.GetComponent(221))
                            ?.RemoveTag(-469423249), e?.RemoveTag(-1802431900)), "Thunderbird" === t
                        .VehicleType && (t.PassengerEntity?.GetComponent(221))
                        ?.RemoveTag(-469423249), this.OnEnterOrLeaveVehicle(t, !0))
                }, this.OnLeaveVehicle = t => {
                    t.IsRolePassenger(!0) && (this.UnRegisterInputHandler(), this.SetVehicleRelatedInputEnable(t
                            .PassengerEntity, !0), t.IsDriver ? this.ActorComp.ClearInput() : this
                        .SetVehicleRelatedInputEnable(this.Entity, !0), this.OnEnterOrLeaveVehicle(t, !1))
                }, this.TestInputEvent = []
        }
        OnInitData(t) {
            return this.InputGroup = new InputFilter_1.InputFilter(InputFilterManager_1.InputFilterManager
                    .CharacterActions, void 0, InputFilterManager_1.InputFilterManager.CharacterAxes, void 0), this
                .MoveDirectionDistanceMin = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "MovementDirectionDistanceMin"), this.MoveDirectionDistanceMax = CommonParamById_1
                .configCommonParamById.GetIntConfig("MovementDirectionDistanceMax"), this
                .MovementDirectionAngleThreshold = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "MovementDirectionAngleThreshold"), this.MoveVectorCache.Reset(), this.MoveDirectionCache
                .Reset(), this.WorldMoveDirectionCache.Reset(), !0
        }
        OnInit(t) {
            return !0
        }
        OnStart() {
            this.PerformComp = this.Entity.GetComponent(250), this.TagComp = this.Entity.GetComponent(221), this
                .ActorComp = this.Entity.GetComponent(251) ?? this.Entity.GetComponent(3), this.pPm(), this
                .AddBlockEvents(), this.InitPassengerInputForbidTagInfo(), EventSystem_1.EventSystem.AddWithTarget(
                    this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.OnEnterVehicle), EventSystem_1
                .EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this
                    .OnLeaveVehicle);
            var t = this.Entity.GetComponent(250)
                ?.Config?.Asset;
            return t && (this.ForwardInputCurve = t.前后输入映射曲线), !0
        }
        OnTick(t) {
            this.Mqu(t), this.NeedUpdateInputDirectAndFacing() && this.UpdateVehicleInputDirectAndFacing()
        }
        vPm() {
            this.Bhh && (EventSystem_1.EventSystem.RemoveWithTarget(this.Bhh, EventDefine_1.EEventName
                    .VehicleInputLayerPress, this.CPm), EventSystem_1.EventSystem.RemoveWithTarget(this.Bhh,
                    EventDefine_1.EEventName.VehicleInputLayerRelease, this.gPm), InputController_1
                .InputController.RemoveInputLayer(this.Bhh), this.Bhh.Clear(), this.Bhh = void 0)
        }
        pPm() {
            var t;
            this.Bhh && this.vPm(), this.Bhh = InputController_1.InputController.CreateInputLayer(4), this.Bhh && ((
                    t = ModelManager_1.ModelManager.CharacterModel.GetHandleByEntity(this.Entity)) && (this.Bhh
                    .Init(t), InputController_1.InputController.AddInputLayer(this.Entity.Id, this.Bhh)),
                EventSystem_1.EventSystem.AddWithTarget(this.Bhh, EventDefine_1.EEventName
                    .VehicleInputLayerPress, this.CPm), EventSystem_1.EventSystem.AddWithTarget(this.Bhh,
                    EventDefine_1.EEventName.VehicleInputLayerRelease, this.gPm))
        }
        Mqu(t) {
            if (0 !== this.InputCaches.length) {
                var e = t * TimeUtil_1.TimeUtil.Millisecond * (ModelManager_1.ModelManager.CharacterModel
                    ?.InverseSelfCenteredTimeDilation ?? 1);
                for (const i of this.InputCaches) i.AccumulateTime += e
            }
        }
        OnEnd() {
            return InputController_1.InputController.RemoveInputHandler(this), this.LastMovementInputTime =
                INVALID_INPUT_TIME, this.InputEvents.length = 0, this.InputCaches.length = 0, this.AxisValues
                .clear(), this.RemoveBlockActionEvents(), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity,
                    EventDefine_1.EEventName.OnVehicleBeenEntered, this.OnEnterVehicle), EventSystem_1.EventSystem
                .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.OnLeaveVehicle), !
                0
        }
        GetPriority() {
            return 1
        }
        GetInputFilter() {
            return this.InputGroup
        }
        HandlePressEvent(t, e) {
            ModelManager_1.ModelManager.BattleInputModel?.GetInputEnable(t) ? this.InputEvents.push(
                    new CharacterInputComponent_1.InputEvent(t, 1, e, this.pyg++)) : Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("Battle", 17, "该战斗输入被禁用，不执行按下操作", ["action", t])
        }
        HandleReleaseEvent(t, e) {
            ModelManager_1.ModelManager.BattleInputModel?.GetInputEnable(t) ? (this.InputEvents.push(
                        new CharacterInputComponent_1.InputEvent(t, 2, e, this.pyg++)), VehicleInputComponent_1
                    .HoldPressMap.set(t, !1), VehicleInputComponent_1.HoldActionMap.delete(t)) : Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Battle", 17, "该战斗输入被禁用，不执行放开操作", ["action", t])
        }
        HandleHoldEvent(t, e) {
            ModelManager_1.ModelManager.BattleInputModel?.GetInputEnable(t) ? (this.InputEvents.push(
                    new CharacterInputComponent_1.InputEvent(t, 3, e)), VehicleInputComponent_1.HoldActionMap
                .set(t, !0)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 72, "该战斗输入被禁用，不执行长按操作", [
                "action", t
            ])
        }
        HandleInputAxis(t, e) {
            let i = e;
            if (Info_1.Info.IsInKeyBoard()) switch (t) {
                case InputEnums_1.EInputAxis.LookUp:
                case InputEnums_1.EInputAxis.Turn:
                case InputEnums_1.EInputAxis.Zoom:
                    i /= Time_1.Time.DeltaTimeSeconds
            }
            this.AxisValues.set(t, i)
        }
        PreProcessInput(t, e) {
            if (Info_1.Info.AxisInputOptimize) {
                this.NextFrameClear && (this.NextFrameClear = !1, this.AxisValues.clear());
                for (const i of this.W$a) this.AxisValues.has(i) && this.AxisValues.delete(i);
                this.W$a.clear()
            } else this.AxisValues.clear()
        }
        PostProcessInput(n, t) {
            this.UpdateMoveCache();
            let e = this.InputEvents,
                s = 0;
            this.IsEnableInputCache() && 0 < this.InputCaches.length && (o = this.GetSpecificInputCaches()) && 0 < o
                .length && (e = [...o, ...this.InputEvents], s = o.length);
            const h = new Array;
            if (e.forEach((t, e) => {
                    var i = this.R8r(n, t);
                    i && 0 !== i.CommandType && (e = e < s ? -1 : e, h.push(new CharacterInputComponent_1
                        .InputCommand(t.Action, t.State, t.Time, i, e, t.Id)))
                }), 0 < this.TestInputEvent.length) {
                let t = e.length;
                for (const r of this.TestInputEvent) {
                    var i = this.R8r(n, r);
                    i && h.push(new CharacterInputComponent_1.InputCommand(r.Action, r.State, r.Time, i, t)), t++
                }
                this.TestInputEvent.length = 0
            }
            var o = this.GetBestInputCommand(h); - 1 === o?.Index && this.RemoveInputCache(o.Action, o.State), this
                .ValidateInputCaches(), this.CacheInputs(o), this.InputEvents.length = 0, 3 === o?.State &&
                VehicleInputComponent_1.HoldPressMap.set(o.Action, !0), void 0 !== o && (ModelManager_1.ModelManager
                    .SundryModel.SceneCheckOn && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 6,
                        "ReceiveInput", ["BestInputCommand", JSON.stringify(o)]), this.ExecuteInputCommand(o,
                        "PostProcessInput"), this.IsEnableExecuteCommandImmediately()) && 1 < h.length && (-1 < (o =
                    h.indexOf(o)) && h.splice(o, 1), this.ExecuteImmediateInputCommand(h))
        }
        ClearInputAxis(t) {
            ModelManager_1.ModelManager.InputModel.IsOpenInputAxisLog && Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "Input", 6, "VehicleInputLog ClearInputAxis"), Info_1.Info.AxisInputOptimize && (t || this
                .AxisValues.clear(), this.NextFrameClear = t)
        }
        ClearSingleAxisInput(t, e) {
            ModelManager_1.ModelManager.InputModel.IsOpenInputAxisLog && Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Input", 6, "VehicleInputLog ClearSingleAxisInput", ["axis", t]), Info_1.Info
                .AxisInputOptimize && (e ? this.W$a.add(t) : this.AxisValues.has(t) && this.AxisValues.set(t, 0))
        }
        GetCameraInput() {
            return [this.QueryInputAxis(InputEnums_1.EInputAxis.Turn) ?? 0, this.QueryInputAxis(InputEnums_1
                .EInputAxis.LookUp) ?? 0]
        }
        GetZoomInput() {
            return this.QueryInputAxis(InputEnums_1.EInputAxis.Zoom) ?? 0
        }
        OnEnterOrLeaveVehicle(t, e) {}
        RegisterInputHandler() {
            InputController_1.InputController.AddInputHandler(this)
        }
        UnRegisterInputHandler() {
            InputController_1.InputController.RemoveInputHandler(this), this.LastMovementInputTime =
                INVALID_INPUT_TIME, this.InputEvents.length = 0, this.InputCaches.length = 0, this.pyg = 0, this
                .AxisValues.clear(), this.LongPressLeaveCondition = !1, VehicleInputComponent_1.HoldPressMap
            .clear(), VehicleInputComponent_1.HoldActionMap.clear()
        }
        SetVehicleRelatedInputEnable(t, e) {
            const i = t?.GetComponent(221);
            i && (e ? this.PassengerInputForbidTagArray.forEach(t => {
                i.RemoveTag(t)
            }) : this.PassengerInputForbidTagArray.forEach(t => {
                i.AddTag(t)
            }))
        }
        ValidateInputCaches() {
            for (let t = this.InputCaches.length - 1; 0 <= t; t--) {
                var e = this.InputCaches[t],
                    i = this.GetCacheTime(e.Action, e.State);
                e.AccumulateTime > i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 67,
                        "[VehicleInputComponent.ValidateInputCaches]输入缓存已过期，移除输入缓存", ["action", e.Action], [
                            "state", e.State
                        ], ["time", e.Time], ["worldTime", e.WorldTime], ["eventId", e.Id]), this.InputCaches
                    .splice(t, 1))
            }
        }
        GetCacheTime(e, i) {
            if (this.GetBpInputComp()) {
                let t = void 0;
                if (this.CacheTimes.has(e) || (t = this.GetBpInputComp()
                        .GetUnrealCacheConfig(e), this.CacheTimes.set(e, t)), t = t || this.CacheTimes.get(e)) {
                    switch (i) {
                        case 1:
                            return t.按下;
                        case 3:
                            return t.长按;
                        case 2:
                            return t.抬起
                    }
                    Log_1.Log.CheckError() && Log_1.Log.Error("Character", 14, "错误的输入状态 ", ["state", i])
                }
            }
            return ZERO_TIME
        }
        R8r(t, e) {
            let i = void 0;
            switch (e.State) {
                case 1:
                    this.DispatchPressEvent(e.Action, e.Time), i = this.w8r(e.Action, e.Time, e.Id);
                    break;
                case 2:
                    this.DispatchReleaseEvent(e.Action, e.Time), i = this.b8r(e.Action, e.Time, e.Id);
                    break;
                case 3:
                    if (e.Action === InputEnums_1.EInputAction.跳跃 && this.IsEnableLongPressLeave) {
                        if (!!!this.CheckIfCanLeave()) return void(this.LongPressLeaveCondition = !1);
                        this.LongPressLeaveCondition || (this.InvalidHoldTime = e.Time, EventSystem_1.EventSystem
                                .Emit(EventDefine_1.EEventName.SkillLongPressStart, e.Action)), this
                            .LongPressLeaveCondition = !0
                    }
                    if (!this.ShouldTriggerHoldEvent(e.Action, e.Time - this.InvalidHoldTime, t)) return void(e
                        .Action = InputEnums_1.EInputAction.None);
                    i = this.HandleHold(e.Action, e.Time)
            }
            return i
        }
        GetBestInputCommand(t) {
            if (0 !== t.length) {
                let i = INVALID_PRIORITY,
                    n = INVALID_PRIORITY_INDEX;
                return t.forEach((t, e) => {
                    t = this.QueryInputPriority(t.Command);
                    t > i && (i = t, n = e)
                }), t[n]
            }
        }
        CacheInputs(t) {
            const i = this.GetWorldTime();
            const n = void 0 !== t ? t.Index : -1;
            this.InputEvents.forEach((t, e) => {
                e !== n && t.Action !== InputEnums_1.EInputAction.None && this.GetCacheTime(t.Action, t
                    .State) !== ZERO_TIME && this.InputCaches.push(new CharacterInputComponent_1
                    .InputCache(t.Action, t.State, t.Time, i, 0, t.Id))
            })
        }
        DispatchPressEvent(t, e) {
            if (this.ActorComp) {
                var i = InputController_1.InputController.GetInputLayers(this.Entity.Id);
                if (i)
                    for (const n of i) n.DispatchPressEvent(t, e);
                else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 72,
                    "[VehicleInputComponent.DispatchPressEvent]", ["EntityId", this.Entity.Id], ["InputLayers",
                        i
                    ])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 6, "Entity Is End")
        }
        w8r(t, e, i = -1) {
            if (this.ActorComp) {
                var n = InputController_1.InputController.GetInputLayers(this.Entity.Id);
                if (n)
                    for (const h of n) {
                        var s = h.HandlePress(t, e);
                        if (s && 0 !== s.CommandType) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 72,
                            "[VehicleInputComponent.HandlePress]输入层级处理指令", ["layerType", h.GetLayerType()],
                            ["action", t], ["commandType", s.CommandType], ["commandValue", s.IntValue], [
                                "eventId", i
                            ]), s
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 72,
                        "[VehicleInputComponent.HandlePress]输入层级为空", ["entityId", this.Entity.Id])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 6, "Entity Is End")
        }
        DispatchReleaseEvent(t, e) {
            if (this.ActorComp) {
                var i = InputController_1.InputController.GetInputLayers(this.Entity.Id);
                if (i)
                    for (const n of i) n.DispatchReleaseEvent(t, e);
                else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 72,
                    "[VehicleInputComponent.DispatchReleaseEvent]", ["EntityId", this.Entity.Id], [
                        "InputLayers", i
                    ])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 6, "Entity Is End")
        }
        b8r(t, e, i = -1) {
            if (this.ActorComp) {
                var n = InputController_1.InputController.GetInputLayers(this.Entity.Id);
                if (n)
                    for (const h of n) {
                        var s = h.HandleRelease(t, e);
                        if (s && 0 !== s.CommandType) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 72,
                            "[VehicleInputComponent.HandleRelease]输入层级处理指令", ["layerType", h
                        .GetLayerType()], ["action", t], ["commandType", s.CommandType], ["commandValue", s
                                .IntValue
                            ], ["eventId", i]), s
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 72,
                        "[VehicleInputComponent.HandleRelease]输入层级为空", ["entityId", this.Entity.Id])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 6, "Entity Is End")
        }
        GetBpInputComp() {
            return this.Bhh?.GetBpInputComp()
        }
        ShouldTriggerHoldEvent(t, e, i) {
            var [n, s] = this.GetHoldConfig(t);
            return s !== NULL_CONFIG_TIME && !(e < s || !n && (VehicleInputComponent_1.HoldPressMap.has(t) &&
                VehicleInputComponent_1.HoldPressMap.get(t) || !(s < e - i * (ModelManager_1.ModelManager
                    .CharacterModel?.InverseSelfCenteredTimeDilation ?? 1))))
        }
        GetHoldConfig(t) {
            if (!this.GetBpInputComp()) return [!1, NULL_CONFIG_TIME];
            let e = void 0;
            return this.HoldConfigs.has(t) || (e = this.GetBpInputComp()
                .GetUnrealHoldConfig(t), this.HoldConfigs.set(t, e)), (e = e || this.HoldConfigs.get(t)) ? [e
                .连续触发, e.触发时间
            ] : [!1, NULL_CONFIG_TIME]
        }
        HandleHold(t, e) {
            if (this.ActorComp) {
                var i = InputController_1.InputController.GetInputLayers(this.Entity.Id);
                if (i)
                    for (const s of i) {
                        var n = s.HandleHold(t, e);
                        if (n && 0 !== n.CommandType) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 72,
                            "[VehicleInputComponent.HandleHold]输入层级处理指令", ["layerType", s.GetLayerType()], [
                                "action", t
                            ], ["commandType", n.CommandType], ["commandValue", n.IntValue]), n
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 72,
                        "[VehicleInputComponent.HandleHold]输入层级为空", ["entityId", this.Entity.Id])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Input", 6, "Entity Is End")
        }
        IsHoldingAction(t) {
            return VehicleInputComponent_1.HoldActionMap.has(t)
        }
        NeedUpdateInputDirectAndFacing() {
            return !!this.PerformComp?.CanBeenManipulated && !!this.PerformComp?.Driver
        }
        UpdateVehicleInputDirectAndFacing() {
            this.UpdateMoveCache(), this.ActorComp.SetInputDirect(this.GetWorldMoveDirectionCache(), !0), this
                .SetInputFacingFromInputDirect()
        }
        SetInputFacingFromInputDirect(t = !0) {
            GravityUtils_1.GravityUtils.GetPlanarSizeSquared2dForActor(this.ActorComp, this.ActorComp
                .InputDirectProxy) > MathUtils_1.MathUtils.SmallNumber ? this.ActorComp.SetInputFacing(this
                .ActorComp.InputDirectProxy) : t && this.ActorComp.SetInputFacing(this.ActorComp
                .ActorForwardProxy)
        }
        GetMoveDirectionCache() {
            return this.MoveDirectionCache
        }
        GetWorldMoveDirectionCache() {
            return this.ActorComp.IsAutonomousProxy && (this.TempRotator.DeepCopy(this.ActorComp
                .ActorRotationProxy), GravityUtils_1.GravityUtils.GetQuatFromRotatorAndGravityForActor(this
                    .ActorComp, this.TempRotator, this.TempQuat), this.TempQuat.RotateVector(this
                    .MoveDirectionCache, this.WorldMoveDirectionCache)), this.WorldMoveDirectionCache
        }
        UpdateMoveCache() {
            this.GetMoveVector(this.MoveVectorCache), 1 < this.MoveVectorCache.SizeSquared2D() && this
                .MoveVectorCache.Normalize(), this.IsSmallInput(this.MoveVectorCache) ? Time_1.Time.Now - this
                .LastMovementInputTime > MOVE_VECTOR_CACHE_TIME && (this.MoveDirectionCache.DeepCopy(this
                        .MoveVectorCache), this.MoveDirectionCache.Normalize(), this.LastMovementInputTime =
                    INVALID_INPUT_TIME) : (this.MoveDirectionCache.DeepCopy(this.MoveVectorCache), this
                    .MoveDirectionCache.Normalize(), this.LastMovementInputTime = Time_1.Time.Now)
        }
        ExecuteInputCommand(t, e) {
            var i = t.Command;
            switch (i.CommandType) {
                case 4:
                    this.ExecuteSprint(i);
                    break;
                case 2:
                    this.ExecuteJump(i);
                    break;
                case 1:
                    this.ExecuteSkill(i)
            }
        }
        ExecuteJump(t) {
            this.Entity.GetComponent(250)
                ?.TryLeave(Global_1.Global.BaseCharacter.CharacterActorComponent.Entity)
        }
        ExecuteSprint(t) {}
        ExecuteSkill(t) {}
        AddBlockEvents() {
            this.TagEventJump = this.AddBlockActionEvent(-469423249, InputEnums_1.EInputAction.跳跃), this
                .TagEventClimb = this.AddBlockActionEvent(766688429, InputEnums_1.EInputAction.攀爬), this
                .TagEventAttack = this.AddBlockActionEvent(-542518289, InputEnums_1.EInputAction.攻击), this
                .TagEventDodge = this.AddBlockActionEvent(581080458, InputEnums_1.EInputAction.闪避), this
                .TagEventSkill = this.AddBlockActionEvent(-541178966, InputEnums_1.EInputAction.技能1), this
                .TagEventVision1 = this.AddBlockActionEvent(-1802431900, InputEnums_1.EInputAction.幻象1), this
                .TagEventUltimateSkill = this.AddBlockActionEvent(-732810197, InputEnums_1.EInputAction.大招), this
                .TagEventVision2 = this.AddBlockActionEvent(-1752099043, InputEnums_1.EInputAction.幻象2), this
                .TagEventLock = this.AddBlockActionEvent(-2140742267, InputEnums_1.EInputAction.锁定目标), this
                .TagEventAim = this.AddBlockActionEvent(-1013832153, InputEnums_1.EInputAction.瞄准), this
                .TagEventMove = this.AddBlockAxisEvent(1616400338, [InputEnums_1.EInputAxis.MoveForward,
                    InputEnums_1.EInputAxis.MoveRight
                ])
        }
        AddBlockActionEvent(t, i) {
            return this.TagComp.ListenForTagAddOrRemove(t, (t, e) => {
                e ? (this.InputGroup.BlockActions.add(i), this.OnAddBlockAction(i)) : this.InputGroup
                    .BlockActions.delete(i)
            })
        }
        AddBlockAxisEvent(t, n) {
            return this.TagComp.ListenForTagAddOrRemove(t, (t, e) => {
                for (const i of n) e ? this.InputGroup.BlockAxes.add(i) : this.InputGroup.BlockAxes.delete(
                    i)
            })
        }
        RemoveBlockActionEvents() {
            this.TagEventJump.EndTask(), this.TagEventClimb.EndTask(), this.TagEventAttack.EndTask(), this
                .TagEventDodge.EndTask(), this.TagEventSkill.EndTask(), this.TagEventVision1.EndTask(), this
                .TagEventUltimateSkill.EndTask(), this.TagEventVision2.EndTask(), this.TagEventLock.EndTask(), this
                .TagEventAim.EndTask(), this.TagEventMove.EndTask()
        }
        InitPassengerInputForbidTagInfo() {
            this.PassengerInputForbidTagArray.push(-541178966), this.PassengerInputForbidTagArray.push(1616400338),
                this.PassengerInputForbidTagArray.push(-469423249), this.PassengerInputForbidTagArray.push(
                    766688429), this.PassengerInputForbidTagArray.push(-542518289), this
                .PassengerInputForbidTagArray.push(581080458), this.PassengerInputForbidTagArray.push(-1802431900),
                this.PassengerInputForbidTagArray.push(-1752099043), this.PassengerInputForbidTagArray.push(-
                    732810197), this.PassengerInputForbidTagArray.push(-2140742267), this
                .PassengerInputForbidTagArray.push(-1013832153)
        }
        OnAddBlockAction(t) {}
        GetNewQuatInLockMode(t, e, i) {
            CameraUtility_1.CameraUtility.GetSocketLocation(void 0, e, this.TempVector, t), this.TempVector
                .SubtractionEqual(this.ActorComp.ActorLocationProxy);
            var e = GravityUtils_1.GravityUtils.GetPlanarSizeSquared2dForActor(this.ActorComp, this.TempVector);
            e < this.MoveDirectionDistanceMin * this.MoveDirectionDistanceMin || (i.Inverse(this.TempQuat), this
                .TempQuat.RotateVector(this.TempVector, this.TempVector), t = this.TempVector.HeadingAngle() *
                MathUtils_1.MathUtils.RadToDeg, Math.abs(t) > this.MovementDirectionAngleThreshold) || (e =
                MathUtils_1.MathUtils.RangeClamp(Math.sqrt(e), this.MoveDirectionDistanceMin, this
                    .MoveDirectionDistanceMax, 0, t), this.TempRotator.Set(0, e, 0), this.TempRotator
                .Quaternion(this.TempQuat), i.Multiply(this.TempQuat, this.TempQuat2), i.DeepCopy(this
                    .TempQuat2))
        }
        QueryInputAxis(t) {
            return this.AxisValues.get(t)
        }
        QueryInputPriority(t) {
            let e = void 0;
            switch (t.CommandType) {
                case 0:
                    break;
                case 1:
                    e = this.QuerySkillPriority(t.IntValue);
                    break;
                default:
                    void 0 === (e = this.QueryCommandPriority(t)) && (e = InputController_1.InputController
                        .QueryCommandPriority(t.CommandType))
            }
            return e = void 0 === e ? INVALID_PRIORITY : e
        }
        QuerySkillPriority(t) {
            return 0
        }
        QueryCommandPriority(t) {}
        GetMoveVector(t) {
            t.X = this.QueryInputAxis(InputEnums_1.EInputAxis.MoveForward) ?? 0, this.ForwardInputCurve && (t.X =
                    this.ForwardInputCurve.GetFloatValue(t.X)), t.Y = this.QueryInputAxis(InputEnums_1.EInputAxis
                    .MoveRight) ?? 0, t.Z = 0, ModelManager_1.ModelManager.InputModel.IsOpenInputAxisLog && Log_1
                .Log.CheckInfo() && Log_1.Log.Info("Input", 6, "VehicleInputLog GetMoveVector", ["Out", t])
        }
        IsSmallInput(t) {
            return t.IsNearlyZero(MathUtils_1.MathUtils.SmallNumber)
        }
        GetWorldTime() {
            return UE.GameplayStatics.GetTimeSeconds(GlobalData_1.GlobalData.World)
        }
        SetVehicleType(t) {
            this.VehicleType = t, this.IsEnableLongPressLeave = "Gongduola" === t || "AutoMoveGongduola" === t ||
                this.IsActionShowLongPress(InputEnums_1.EInputAction.跳跃)
        }
        IsActionShowLongPress(t) {
            var e = this.Entity.GetComponent(0)
                ?.GetTemplateId();
            if (e) {
                e = ConfigManager_1.ConfigManager.SkillButtonConfig.GetAllSkillVehicleButtonConfig(e);
                if (e)
                    for (const i of e)
                        if (i.ActionType === t && i.ShowLongPress) return !0
            }
            return !1
        }
        CheckIfCanLeave() {
            return "Gongduola" !== this.VehicleType || !!this.Entity.GetComponent(254)
                ?.CheckIfCanLeave()
        }
        IsEnableInputCache() {
            return !1
        }
        GetSpecificInputCaches() {}
        RemoveInputCache(e, i) {
            for (let t = this.InputCaches.length - 1; 0 <= t; t--) {
                var n = this.InputCaches[t];
                n.Action === e && n.State === i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 67,
                        "[VehicleInputComponent.RemoveInputCache]移除输入缓存", ["action", n.Action], ["state", n
                            .State
                        ], ["time", n.Time], ["worldTime", n.WorldTime], ["eventId", n.Id]), this.InputCaches
                    .splice(t, 1))
            }
        }
        IsEnableExecuteCommandImmediately() {
            return !1
        }
        GetImmediateInputCommands(t) {}
        ExecuteImmediateInputCommand(t) {
            t = this.GetImmediateInputCommands(t);
            if (t)
                for (const e of t) this.ExecuteInputCommand(e, "ExecuteImmediateInputCommand")
        }
        TestActionInput(t, e, i) {
            t = new CharacterInputComponent_1.InputEvent(t, e, i);
            this.TestInputEvent.push(t)
        }
    };
VehicleInputComponent.HoldPressMap = new Map, VehicleInputComponent.HoldActionMap = new Map, VehicleInputComponent =
    VehicleInputComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(257)], VehicleInputComponent),
    exports.VehicleInputComponent = VehicleInputComponent;
//# sourceMappingURL=VehicleInputComponent.js.map

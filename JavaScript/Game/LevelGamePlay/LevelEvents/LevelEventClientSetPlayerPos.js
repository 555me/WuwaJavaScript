"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventClientSetPlayerPos = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    GravityUtils_1 = require("../../Utils/GravityUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    LevelGeneralContextDefine_1 = require("../LevelGeneralContextDefine"),
    LevelGeneralNetworks_1 = require("../LevelGeneralNetworks"),
    MOTION_BLUR_DELAY_PROCESS_TIME = 100;
class LevelEventClientSetPlayerPos extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.OPt = void 0, this.hpl = !1, this.yJi = 0, this._pl = e => {
            var t, r, o, i, l, a, s;
            this.OPt && Global_1.Global.BaseCharacter?.IsValid() && (a = ModelManager_1.ModelManager
                .CreatureModel.GetCompleteEntityData(this.OPt.TelePortConfig.SourcePosEntityId), r =
                ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(this.OPt.TelePortConfig
                    .TargetPosEntityId), a) && r && (o = Global_1.Global.BaseCharacter
                .CharacterActorComponent, (l = Rotator_1.Rotator.Create())
                .Set(a.Transform?.Rot?.Y ?? 0, a.Transform?.Rot?.Z ?? 0, a.Transform?.Rot?.X ?? 0), (i =
                    Vector_1.Vector.Create())
                .FromConfigVector(a.Transform?.Pos ?? Vector_1.Vector.ZeroVector), (a = Rotator_1
                    .Rotator.Create())
                .Set(r.Transform?.Rot?.Y ?? 0, r.Transform?.Rot?.Z ?? 0, r.Transform?.Rot?.X ?? 0), (t =
                    Vector_1.Vector.Create())
                .FromConfigVector(r.Transform?.Pos ?? Vector_1.Vector.ZeroVector), r = GravityUtils_1
                .GravityUtils.GetGravityDirectByEntityData(r), l.Quaternion()
                .Inverse(MathUtils_1.MathUtils.CommonTempQuat), l = Quat_1.Quat.Create(), MathUtils_1
                .MathUtils.CommonTempQuat.Multiply(o.ActorQuatProxy, l), s = Vector_1.Vector.Create(), o
                .ActorLocationProxy.Subtraction(i, s), MathUtils_1.MathUtils.CommonTempQuat
                .RotateVector(s, s), o = Quat_1.Quat.Create(), a.Quaternion()
                .Multiply(l, o), i = Vector_1.Vector.Create(), a.Quaternion()
                .RotateVector(s, i), i.AdditionEqual(t), l = r.Multiply(-1, Vector_1.Vector.Create()), o
                .GetForwardVector(MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils
                .LookRotationUpFirst(MathUtils_1.MathUtils.CommonTempVector, l, o), (a = Global_1.Global
                    .BaseCharacter.CharacterActorComponent?.Entity.GetComponent(74)) && (a
                    .CollectSampleAndSend(!0), s = a.GetEnableMovementSync(), this.hpl = s) && a
                .SetEnableMovementSync(!1), this.upl(i, o.Rotator(), e)) ? (Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("LevelEvent", 50, "开始客户端传送", ["开始位置", Global_1.Global.BaseCharacter
                    .CharacterActorComponent?.ActorLocationProxy
                ], ["目标位置", i], ["开始旋转", Global_1.Global.BaseCharacter.CharacterActorComponent
                    ?.ActorRotationProxy
                ], ["目标旋转", o.Rotator()], ["原因", "ClientSetPlayerPos"]), (ControllerHolder_1
                    .ControllerHolder.TeleportController.QueryCanTeleportNoLoading(i.ToUeVector()) ?
                    ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer({
                        ClientReason: "LevelEventClientSetPlayerPos",
                        TargetPosition: i.ToUeVector(),
                        TargetRotation: o.Rotator(),
                        TargetGravityDirect: r,
                        TeleportMode: 1,
                        KeepCameraRelativeRotation: !0
                    }) : ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayer({
                        ClientReason: "LevelEventClientSetPlayerPos",
                        TargetPosition: i.ToUeVector(),
                        TargetRotation: o.Rotator(),
                        TargetGravityDirect: r,
                        TeleportMode: 0,
                        ServerReason: Protocol_1.Aki.Protocol.v4s.Xvs,
                        NeedRequestToServer: !1
                    }))
                .finally(this.cpl)) : this.cpl(!1)
        }, this.cpl = (e = !0) => {
            this._3C(e), Global_1.Global.BaseCharacter?.IsValid() && this.hpl && ((Global_1.Global
                    .BaseCharacter.CharacterActorComponent?.Entity.GetComponent(74))
                ?.SetEnableMovementSync(!0), this.hpl = !1)
        }
    }
    ExecuteNew(e, t) {
        this.OPt = e, this.OPt && this.OPt.TelePortConfig.Type === IAction_1.EClientTeleportType
            .RelativeEntityPos && t instanceof LevelGeneralContextDefine_1.TriggerContext && Global_1.Global
            .BaseCharacter?.IsValid() ? ModelManager_1.ModelManager.TeleportModel.IsTeleport ? (Log_1.Log
                .CheckError() && Log_1.Log.Error("Teleport", 79, "当前正处于传送过程中，无法进行客户端先行传送", ["TriggerId", t
                    .TriggerEntityId
                ], ["ActionId", this.ActionIndex]), this.FinishExecute(!1)) : (this.u3C(), TimerSystem_1
                .GameplayTimerSystem.Delay(() => {
                    this._pl(t)
                }, MOTION_BLUR_DELAY_PROCESS_TIME)) : this.FinishExecute(!1)
    }
    upl(t, r, e) {
        if (!e.TriggerEntityId) return !1;
        var o = EntitySystem_1.EntitySystem.Get(e.TriggerEntityId);
        if (!o) return !1;
        o = o.GetComponent(0);
        const i = o.GetPbDataId();
        o = o.GetCreatureDataId();
        return LevelGeneralNetworks_1.LevelGeneralNetworks.RequestClientTeleportByClientTrigger(o, i, t, r, this
            .ActionIndex, 1 === e.TriggerType, e => {
                e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log.Error(
                    "LevelEvent", 50, "客户端传送请求失败", ["TriggerId", i], ["ActionId", this.ActionIndex], [
                        "Location", t
                    ], ["Rotation", r])
            }), !0
    }
    u3C() {
        this.yJi = UE.KismetSystemLibrary.GetConsoleVariableFloatValue("r.MotionBlur.Amount"), UE
            .KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.InvalidSeveralFrameOcculusion 30"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                .GlobalData.World, "r.MotionBlur.Amount 0")
    }
    _3C(e) {
        !this.yJi || UE.KismetSystemLibrary.GetConsoleVariableFloatValue("r.MotionBlur.Amount") ? this
            .FinishExecute(e) : TimerSystem_1.GameplayTimerSystem.Delay(() => {
                UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                    "r.MotionBlur.Amount " + this.yJi), this.FinishExecute(e)
            }, MOTION_BLUR_DELAY_PROCESS_TIME)
    }
}
exports.LevelEventClientSetPlayerPos = LevelEventClientSetPlayerPos;
//# sourceMappingURL=LevelEventClientSetPlayerPos.js.map

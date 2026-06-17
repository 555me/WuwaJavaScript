"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PawnTurnActionController = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    CustomMovementDefine_1 = require("../../Character/Common/Component/Move/CustomMovementDefine"),
    TURN_ANGLE_MAX = 60;
class PawnTurnActionController {
    constructor(t) {
        this.Jh = void 0, this.Krr = void 0, this.vir = Vector_1.Vector.Create(), this.Hte = void 0, this.Gce =
            void 0, this.NeedTurn = !1, this.WaitTurnEnd = !1, this.PlayerOffset = Vector_1.Vector.Create(), this
            .IsPlayerInputLocked = !1, this.OnTurnEndHandle = void 0, this.OnTurnToDefaultForwardEndHandle = void 0,
            this.OnTurnToInteractTargetEndHandle = void 0, this.Xrr = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Pawn", 50, "转身开始", ["PbDataId", this.Hte?.CreatureData
                    .GetPbDataId()
                ])
            }, this.$rr = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Pawn", 50, "转身结束", ["PbDataId", this.Hte?.CreatureData
                    .GetPbDataId()
                ]), this.RemoveEvents(), this.OnTurnEndHandle && this.OnTurnEndHandle()
            }, this.Yrr = () => {
                var t;
                this.Gce?.Valid ? (t = Global_1.Global.BaseCharacter.CharacterActorComponent, this.Gce.Entity
                        .GetComponent(203)
                        ?.SightTarget(t, 3), this.WaitTurnEnd && (this.Jrr(!1), this
                            .OnTurnToInteractTargetEndHandle) && this.OnTurnToInteractTargetEndHandle()) : this
                    .OnTurnToInteractTargetEndHandle && this.OnTurnToInteractTargetEndHandle()
            }, this.zrr = () => {
                this.OnTurnToDefaultForwardEndHandle && this.OnTurnToDefaultForwardEndHandle()
            }, this.Jh = t, this.Gce = t.GetComponent(50), this.Hte = t.GetComponent(1), this.Gce?.Valid && this.vir
            .DeepCopy(this.Hte.ActorForwardProxy)
    }
    AddEvents() {
        EventSystem_1.EventSystem.HasWithTarget(this.Jh, EventDefine_1.EEventName.CharTurnBegin, this.Xrr) || (
            EventSystem_1.EventSystem.AddWithTarget(this.Jh, EventDefine_1.EEventName.CharTurnBegin, this.Xrr),
            EventSystem_1.EventSystem.AddWithTarget(this.Jh, EventDefine_1.EEventName.CharTurnEnd, this.$rr))
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.HasWithTarget(this.Jh, EventDefine_1.EEventName.CharTurnBegin, this.Xrr) && (
            EventSystem_1.EventSystem.RemoveWithTarget(this.Jh, EventDefine_1.EEventName.CharTurnBegin, this
                .Xrr), EventSystem_1.EventSystem.RemoveWithTarget(this.Jh, EventDefine_1.EEventName.CharTurnEnd,
                this.$rr))
    }
    TurnToInteractTarget() {
        if (this.NeedTurn)
            if (this.Gce?.Valid)
                if (1 === this.Gce.CharacterMovement.MovementMode || 6 === this.Gce.CharacterMovement
                    .MovementMode && this.Gce.CharacterMovement.CustomMovementMode === CustomMovementDefine_1
                    .CUSTOM_MOVEMENTMODE_RIDE) {
                    var t = Global_1.Global.BaseCharacter.CharacterActorComponent,
                        i = this.Gce.Entity;
                    const o = i.GetComponent(203);
                    i = i.GetComponent(3);
                    if (i) {
                        var e = Vector_1.Vector.Create(t.ActorLocationProxy),
                            s = (e.AdditionEqual(this.PlayerOffset), i.InputFacingProxy),
                            e = e.SubtractionEqual(i.ActorLocationProxy),
                            s = (e.Z = 0, e.Normalize(), e.ToOrientationRotator(MathUtils_1.MathUtils
                                .CommonTempRotator), MathUtils_1.MathUtils.GetAngleByVectorDot(s, e));
                        if (s < TURN_ANGLE_MAX) o && o.SightTarget(t, 3), this.OnTurnToInteractTargetEndHandle &&
                            this.OnTurnToInteractTargetEndHandle(), Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC",
                                50, "[PawnTurnActionController.TurnToInteractTarget][交互转身] 夹角小于阈值，转头不转身", [
                                    "PbDataID", this.Hte?.CreatureData.GetPbDataId()
                                ], ["Angle", s], ["TurnAngleMax", TURN_ANGLE_MAX], ["CurRot", i.ActorRotationProxy],
                                ["CurInputRot", i.InputRotatorProxy], ["TarRot", MathUtils_1.MathUtils
                                    .CommonTempRotator
                                ]);
                        else {
                            this.WaitTurnEnd ? this.Jrr(!0) : this.OnTurnToInteractTargetEndHandle && this
                                .OnTurnToInteractTargetEndHandle();
                            e = Vector_1.Vector.Create(t.ActorLocationProxy);
                            e.AdditionEqual(this.PlayerOffset);
                            const o = this.Jh.GetComponent(51);
                            o.PerformTurn(2, {
                                    TargetLocation: e
                                }), this.OnTurnEndHandle = this.Yrr, this.AddEvents(), Log_1.Log.CheckInfo() &&
                                Log_1.Log.Info("NPC", 50,
                                    "[PawnTurnActionController.TurnToInteractTarget][交互转身] 添加转身监听事件", ["PbDataID",
                                        this.Hte?.CreatureData.GetPbDataId()
                                    ]), this.Krr = !0
                        }
                    }
                } else this.OnTurnToInteractTargetEndHandle && this.OnTurnToInteractTargetEndHandle();
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("NPC", 50,
            "[PawnTurnActionController.TurnToInteractTarget][交互转身] MoveComp不合法", ["PbDataID", this.Hte
                ?.CreatureData.GetPbDataId()
            ]), this.OnTurnToInteractTargetEndHandle && this.OnTurnToInteractTargetEndHandle();
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("NPC", 50,
            "[PawnTurnActionController.TurnToInteractTarget][交互转身] NeedTurn为False", ["PbDataID", this.Hte
                ?.CreatureData.GetPbDataId()
            ]), this.OnTurnToInteractTargetEndHandle && this.OnTurnToInteractTargetEndHandle()
    }
    Jrr(t) {
        var i, e = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity;
        e && (i = e.GetComponent(69), t ? (e.GetComponent(3)
                .SetInputDirect(Vector_1.Vector.ZeroVector), i.ClearMoveVectorCache(), i.SetActive(!1)) : i
            .SetActive(!0), this.IsPlayerInputLocked = t)
    }
    TurnToDefaultForward() {
        if (this.Gce?.Valid) {
            var t = this.Gce.Entity;
            const i = t.GetComponent(203);
            if (i?.SightTarget(void 0, 3), this.NeedTurn && this.Krr)
                if (1 === this.Gce.CharacterMovement.MovementMode || 6 === this.Gce.CharacterMovement
                    .MovementMode && this.Gce.CharacterMovement.CustomMovementMode === CustomMovementDefine_1
                    .CUSTOM_MOVEMENTMODE_RIDE) {
                    if (t.GetComponent(3)) {
                        const i = this.Jh.GetComponent(51);
                        i.PerformTurn(2, {
                                Direction: this.vir
                            }), this.OnTurnEndHandle = this.zrr, this.AddEvents(), Log_1.Log.CheckInfo() && Log_1
                            .Log.Info("NPC", 50, "[PawnTurnActionController.TurnToDefaultForward][结束交互转身] 添加转身监听事件",
                                ["PbDataID", this.Hte?.CreatureData.GetPbDataId()])
                    }
                    this.Krr = !1
                } else this.OnTurnToDefaultForwardEndHandle && this.OnTurnToDefaultForwardEndHandle();
            else this.OnTurnToDefaultForwardEndHandle && this.OnTurnToDefaultForwardEndHandle()
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("NPC", 50,
            "[PawnTurnActionController.TurnToDefaultForward][结束交互转身] MoveComp不合法", ["PbDataID", this.Hte
                ?.CreatureData.GetPbDataId()
            ]), this.OnTurnToDefaultForwardEndHandle && this.OnTurnToDefaultForwardEndHandle()
    }
    UpdateDefaultDirect(t) {
        this.vir.DeepCopy(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 50,
            "[PawnTurnActionController.UpdateDefaultDirect]更新默认朝向", ["PbDataID", this.Hte?.CreatureData
                .GetPbDataId()
            ], ["NewDirect", t])
    }
    Dispose() {
        this.RemoveEvents(), this.Gce = void 0, this.IsPlayerInputLocked && this.Jrr(!1)
    }
}
exports.PawnTurnActionController = PawnTurnActionController;
//# sourceMappingURL=PawnTurnActionController.js.map

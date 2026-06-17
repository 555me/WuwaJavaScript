"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelGamePlayController = void 0;
const UE = require("ue"),
    Log_1 = require("../../Core/Common/Log"),
    Time_1 = require("../../Core/Common/Time"),
    Protocol_1 = require("../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../Core/Entity/EntitySystem"),
    ControllerBase_1 = require("../../Core/Framework/ControllerBase"),
    Net_1 = require("../../Core/Net/Net"),
    MathUtils_1 = require("../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../Common/Event/EventDefine"),
    EventSystem_1 = require("../Common/Event/EventSystem"),
    Global_1 = require("../Global"),
    ConfigManager_1 = require("../Manager/ConfigManager"),
    ControllerHolder_1 = require("../Manager/ControllerHolder"),
    ModelManager_1 = require("../Manager/ModelManager"),
    CombatMessage_1 = require("../Module/CombatMessage/CombatMessage"),
    EntityHandle_1 = require("../NewWorld/Character/EntityHandle"),
    WaitEntityTask_1 = require("../World/Define/WaitEntityTask"),
    SHOW_FAKE_ERROR_CODE_TIPS_INTERVAL = 1e3,
    LEVEL_GAME_PLAY_DEBUG_KEY = "LevelGameplay";
class LevelGamePlayController extends ControllerBase_1.ControllerBase {
        static HandleScanResponse(e, t = 0) {
            return !(!e || !UE.KuroStaticLibrary.IsImplementInterface(e.GetClass(), UE.BPI_CreatureInterface_C
                .StaticClass()) || (e = e, !(e = EntitySystem_1.EntitySystem.Get(e.GetEntityId()))) || (e
                .GetComponent(90)
                ?.StartProcess(t), e.GetComponent(77)
                ?.ShowScanEffect(), 0))
        }
        static HandleScanEntityResponse(e, t = 0) {
            e.GetComponent(90)
                ?.StartProcess(t), e.GetComponent(77)
                ?.ShowScanEffect()
        }
        static HandleClearAllScanEffect() {}
        static MultiplayerLimitTypeCheck(e, t = !0) {
            if (!ModelManager_1.ModelManager.GameModeModel.IsMulti) return !0;
            switch (e) {
                case 2:
                    return t && LevelGamePlayController.ShowFakeErrorCodeTips(), !1;
                case 0:
                    var a = ModelManager_1.ModelManager.PlayerInfoModel.GetId() === ModelManager_1.ModelManager
                        .CreatureModel.GetWorldOwner();
                    return !a && t && LevelGamePlayController.ShowFakeErrorCodeTips(), a;
                case 1:
                    return !0;
                default:
                    return Log_1.Log.CheckError() && Log_1.Log.Error("Level", 7,
                        "[MultiplayerCommonCheck] 不支持的联机限制类型"), !1
            }
        }
        static ShowFakeErrorCodeTips(e = 600064) {
            Time_1.Time.Now - this.lUe < SHOW_FAKE_ERROR_CODE_TIPS_INTERVAL || (this.lUe = Time_1.Time.Now, e =
                ConfigManager_1.ConfigManager.ErrorCodeConfig.GetTextByErrorId(e), ControllerHolder_1
                .ControllerHolder.GenericPromptController.ShowPromptByItsType(9, void 0, void 0, [e]))
        }
        static OnInit() {
            return Net_1.Net.Register(27083, LevelGamePlayController._Ue), Net_1.Net.Register(16532,
                    LevelGamePlayController.uUe), Net_1.Net.Register(26965, LevelGamePlayController.cUe), Net_1.Net
                .Register(15456, LevelGamePlayController.dUe), Net_1.Net.Register(29213, LevelGamePlayController
                    .OnEnableNearbyTrackingNotify), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnSceneItemVisionCaptureAdd, this.Rku), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnSceneItemVisionCaptureRemove, this.aXt), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.OnSceneItemVisionCaptureAddFinish, this.wku), this.fUe = new Map, this
                .InitTickOptimize(2, 4), !0
        }
        static OnClear() {
            return Net_1.Net.UnRegister(27083), Net_1.Net.UnRegister(16532), Net_1.Net.UnRegister(26965), Net_1.Net
                .UnRegister(15456), Net_1.Net.UnRegister(29213), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.OnSceneItemVisionCaptureAdd, this.Rku), EventSystem_1.EventSystem.Remove(
                    EventDefine_1.EEventName.OnSceneItemVisionCaptureRemove, this.aXt), EventSystem_1.EventSystem
                .Remove(EventDefine_1.EEventName.OnSceneItemVisionCaptureAddFinish, this.wku), !(this.fUe = void 0)
        }
        static HPp(e) {
            1 < ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(LEVEL_GAME_PLAY_DEBUG_KEY) && Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("LevelPlay", 72, "UpdateFlowerPollution", ["Delta", e], [
                    "flowerPollution", ModelManager_1.ModelManager.LevelGamePlayModel?.FlowerPollutionManager
                ]), ModelManager_1.ModelManager.LevelGamePlayModel?.FlowerPollutionManager?.UpdateFlowerPollution(e)
        }
        static ThrowDamageChangeRequest(e, t) {
            var a = Protocol_1.Aki.Protocol.Dms.create();
            a.F4n = MathUtils_1.MathUtils.NumberToLong(ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(
                e)), a.I5n = MathUtils_1.MathUtils.NumberToLong(t), Net_1.Net.Call(24784, a, e => {
                switch (e.Q4n) {
                    case Protocol_1.Aki.Protocol.Q4n.KRs:
                    case Protocol_1.Aki.Protocol.Q4n.Proto_ErrThrowDamageEntityNotExit:
                    case Protocol_1.Aki.Protocol.Q4n.Proto_ErrThrowDamageReqEntityIsAlreadyDead:
                        break;
                    default:
                        ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n,
                            27580)
                }
            })
        }
        static ManipulatableBeCastOrDrop2Server(e, t) {
            var a = Protocol_1.Aki.Protocol.Uds.create();
            a.F4n = MathUtils_1.MathUtils.NumberToLong(ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(
                e)), a.vul = t, Net_1.Net.Call(26442, a, e => {
                switch (e.Q4n) {
                    case Protocol_1.Aki.Protocol.Q4n.KRs:
                    case Protocol_1.Aki.Protocol.Q4n.Proto_ErrBeControlledEntityNotExist:
                        break;
                    default:
                        ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n,
                            27580)
                }
            })
        }
        static async GetRewardTreasureBoxRequest(e) {
            if (this.fUe?.get(e)) return !1;
            this.fUe.set(e, !0);
            var t = Protocol_1.Aki.Protocol.wms.create(),
                a = (t.F4n = MathUtils_1.MathUtils.NumberToLong(ModelManager_1.ModelManager.CreatureModel
                    .GetCreatureDataId(e)), await Net_1.Net.CallAsync(20784, t));
            if (this.fUe.delete(e), !a) return !1;
            switch (a.Q4n) {
                case Protocol_1.Aki.Protocol.Q4n.KRs:
                case Protocol_1.Aki.Protocol.Q4n.Proto_ErrInteractRange:
                    break;
                default:
                    return ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(a.Q4n,
                        28868), !1
            }
            return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OpenTreasureBox, e), !0
        }
        static ElevatorStateChangeRequest(e, t, a, o) {
            var r = Protocol_1.Aki.Protocol.WZn.create();
            r.F4n = MathUtils_1.MathUtils.NumberToLong(ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(
                e)), r.L5n = t, r.Y4n = a, Net_1.Net.Call(18123, r, e => {
                if (o(), e) switch (e.Q4n) {
                    case Protocol_1.Aki.Protocol.Q4n.KRs:
                    case Protocol_1.Aki.Protocol.Q4n.Proto_ErrElevatorLocked:
                        break;
                    default:
                        ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e
                            .Q4n, 25895)
                }
            })
        }
        static OnManipulatableItemExitAreaInternal(e, t, a = 0) {
            var o, r, l, n = e instanceof EntityHandle_1.EntityHandle ? e.Entity : e;
            e && n ? (r = n.GetComponent(218), l = n.GetComponent(172), (o = n.GetComponent(170)) || Log_1.Log
                .CheckError() && Log_1.Log.Error("Character", 31, "[Manipulate] 重置控物对象实体时找不到对应的控物组件"), r && l &&
                l.HasMoveAuthority() && (o?.ResetItemLocationAndRotation(a, !0), r = n.GetComponent(180)) && r
                .StopTimerOnResetPos(), o && o.ControlledByLocalPlayer() && (l = t ?? "ResetPositionTip",
                    ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(l), a =
                    Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity) && (n = a.GetComponent(
                72)) && e.Id === n.GetHoldingEntity()
                ?.Id && n.StopManipulate()) : Log_1.Log.CheckError() && Log_1.Log.Error("Character", 19,
                "[Manipulate] 重置控物对象实体时找不到对应的Entity")
        }
        static EntityFollowTrackRequest(e, t) {
            var a = Protocol_1.Aki.Protocol.Nds.create();
            a.F4n = MathUtils_1.MathUtils.NumberToLong(e), Net_1.Net.Call(18201, a, t)
        }
        static EntityBuffProducerRequest(e, t) {
            var a = Protocol_1.Aki.Protocol._es.create();
            a.D5n = MathUtils_1.MathUtils.NumberToLong(e), Net_1.Net.Call(20960, a, t)
        }
        static ShootTargetHitGearStateChangeRequest(e, t, a, o, r) {
            var l = Protocol_1.Aki.Protocol.Lms.create();
            l.F4n = MathUtils_1.MathUtils.NumberToLong(ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(
                e)), l.yX_ = t, l.Mjn = a, o && (l.Ced = o), Net_1.Net.Call(23053, l, r)
        }
        static OnEnableNearbyTrackingNotify(t) {
            for (const e of t.PSs) {
                const a = MathUtils_1.MathUtils.LongToNumber(e);
                WaitEntityTask_1.WaitEntityTask.Create("LevelGamePlayController.OnEnableNearbyTrackingNotify", a,
                    e => {
                        e && (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(a)) && (e = e.Entity
                            .GetComponent(174)) && (e.EnableTracking = t.yIs)
                    }, 6e4, !0, !0)
            }
        }
        static EntityAdsorbRequest(e, t) {
            var a = Protocol_1.Aki.Protocol.Fes.create();
            a.F4n = e, Net_1.Net.Call(21060, a, t)
        }
        static RequestChairSit(e, t, a) {
            var o = Protocol_1.Aki.Protocol.rms.create(),
                e = (o.F4n = MathUtils_1.MathUtils.NumberToLong(e), o.U5n = t, Global_1.Global.BaseCharacter
                    ?.CharacterActorComponent.Entity.GetComponent(0)
                    .GetCreatureDataId());
            e && (o.R5n = CombatMessage_1.CombatNet.CreateCombatCommon(e)), o.x5n = a, Net_1.Net.Call(23875, o,
            e => {
                (Global_1.Global.BaseCharacter.CharacterActorComponent?.Entity.GetComponent(31))
                ?.OnResponseSit(t, e.Q4n)
            })
        }
        static ClientAddTagToTarget(e, t) {
            ModelManager_1.ModelManager.ClientTagModel.ClientAddTagToTarget(e.Id, t), EventSystem_1.EventSystem
                .OnceWithTarget(e, EventDefine_1.EEventName.RemoveEntity, () => {
                    ModelManager_1.ModelManager.ClientTagModel.ClearTargetTagAdded(e.Id)
                })
        }
        static ClientRemoveTagFromTarget(e, t) {
            return ModelManager_1.ModelManager.ClientTagModel.ClientRemoveTagFromTarget(e, t)
        }
        static ConstraintProcessedValue(e, t) {
            let a = t;
            switch (e.Type) {
                case "Constant":
                    a = e.Value;
                    break;
                case "Constraint":
                    switch (e.Value.Type) {
                        case "Clamp":
                            a = MathUtils_1.MathUtils.Clamp(a, e.Value.MinValue, e.Value.MaxValue);
                            break;
                        case "Max":
                            a = Math.min(a, e.Value.MaxValue);
                            break;
                        case "Min":
                            a = Math.max(a, e.Value.MinValue)
                    }
            }
            return a
        }
        static RegisterFollowerPollution(e) {
            ModelManager_1.ModelManager.LevelGamePlayModel.FlowerPollutionManager !== e && ModelManager_1
                .ModelManager.LevelGamePlayModel.FlowerPollutionManager?.ClearFlowerPollution(), ModelManager_1
                .ModelManager.LevelGamePlayModel.FlowerPollutionManager = e, this.ResumeTick()
        }
        static UnregisterFollowerPollution(e) {
            ModelManager_1.ModelManager.LevelGamePlayModel.FlowerPollutionManager === e && (e
            .ClearFlowerPollution(), ModelManager_1.ModelManager.LevelGamePlayModel.FlowerPollutionManager =
                void 0, this.PauseTick())
        }
    }(exports.LevelGamePlayController = LevelGamePlayController)
    .fUe = void 0, LevelGamePlayController.lUe = 0, LevelGamePlayController.UseNewScanSystem = !0,
    LevelGamePlayController.OnTick = e => {
        LevelGamePlayController.HPp(e)
    }, LevelGamePlayController.cUe = e => {}, LevelGamePlayController.uUe = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 17, "服务端通知耐久度变化", ["CreatureDataId", e.F4n], ["耐久度", e.jqs]);
        var t, a, o = ModelManager_1.ModelManager.CreatureModel.GetEntity(MathUtils_1.MathUtils.LongToNumber(e.F4n));
        o?.Valid && (t = o.Entity.GetComponent(0), e = e.jqs, a = t.GetDurabilityValue(), t.SetDurabilityValue(e),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnAnySceneItemDurabilityChange, o, e, a))
    }, LevelGamePlayController._Ue = e => {
        var t = MathUtils_1.MathUtils.LongToNumber(e.s5n),
            t = ModelManager_1.ModelManager.CreatureModel.GetEntity(t);
        t && (t.Entity.GetComponent(0)
            .UpdateEntityCommonTags(e.aSs), t.Entity.GetComponent(212)
            .SyncTagsFromServer(e.aSs))
    }, LevelGamePlayController.dUe = e => {
        var t = MathUtils_1.MathUtils.LongToNumber(e.F4n),
            t = ModelManager_1.ModelManager.CreatureModel.GetEntity(t);
        if (t) {
            var a = t.Entity.GetComponent(153);
            if (a) switch (e.Pmu?.h5n) {
                case Protocol_1.Aki.Protocol.Gmu.dm1:
                    var o = e.Pmu.Umu;
                    o ? a.MoveToTargetFloorByTeleport(e.P5n, o.Dmu ?? 0, o.Bmu ?? 0, o.kmu, o.Omu) : Log_1.Log
                        .CheckError() && Log_1.Log.Error("SceneItem", 79,
                            "MoveToTargetFloorByTeleport Failed, Proto_MoveTeleport is undefined", ["EntityId", e
                                .F4n
                            ]);
                    break;
                case Protocol_1.Aki.Protocol.Gmu.Krd:
                    o = e.Pmu.Krd;
                    if (!o) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 79,
                        "MoveToTargetFloorByCurve Failed, Proto_CustomSpeed is undefined", ["EntityId",
                            e.F4n
                        ]));
                    a.MoveToTargetFloorByCurve(e.P5n, o.Yrd, o.Xrd);
                    break;
                default:
                    Protocol_1.Aki.Protocol.Gmu.Proto_Default;
                    a.MoveToTargetFloor(e.P5n, "ServerNotify")
            }
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 35, "OnElevatorMoveNotify No Entity", ["id", e.F4n])
    }, LevelGamePlayController.Rku = (e, t) => {
        ModelManager_1.ModelManager.VisionCaptureModel?.AddVisionCapture(e, t)
    }, LevelGamePlayController.aXt = e => {
        ModelManager_1.ModelManager.VisionCaptureModel?.RemoveVisionCapture(e)
    }, LevelGamePlayController.wku = (e, t) => {
        ModelManager_1.ModelManager.VisionCaptureModel?.AddVisionCaptureFinish(e, t)
    };
//# sourceMappingURL=LevelGamePlayController.js.map

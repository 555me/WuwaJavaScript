"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GamepadController = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    InputSettings_1 = require("../../InputSettings/InputSettings"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    GamepadPsFeedbackData_1 = require("./GamepadPsFeedbackData"),
    GamepadPsFeedbackListenTagModule_1 = require("./GamepadPsFeedbackListenTagModule"),
    GamepadPsFeedbackModule_1 = require("./GamepadPsFeedbackModule"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    QTE_GAMEPAD_SHAKE = "Qte_GamepadShake",
    MANIPULATABLE_GAMEPAD_SHAKE = "Manipulatable_GamepadShake",
    LEVELEVENT_GAMEPAD_SHAKE = "LevelEventTriggerGamepadShake",
    MP4_GAMEPAD_SHAKE_TICK_MS = 50;
class GamepadController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return this.XKt.push(CommonParamById_1.configCommonParamById.GetStringConfig("FKHitForceFeedbackPath")),
                this.XKt.push(CommonParamById_1.configCommonParamById.GetStringConfig("LightHitForceFeedbackPath")),
                this.XKt.push(CommonParamById_1.configCommonParamById.GetStringConfig("HeavyHitForceFeedbackPath")),
                this.cWm.Init(), !0
        }
        static OnClear() {
            return this.Q_d(), this.K_d.Clear(), this.cWm.Clear(), !0
        }
        static PlayForceFeedbackByHit(e) {
            var a;
            Info_1.Info.IsInGamepad() && ((a = this.$Kt[e]) ? GamepadController.PlayKuroForceFeedback(a, void 0, !1,
                !1, !1, "Hit") : (a = this.XKt[e], ResourceSystem_1.ResourceSystem.LoadAsync(a, UE
                .KuroForceFeedbackEffect, e => {
                    e && GamepadController.PlayKuroForceFeedback(e, void 0, !1, !1, !1, "Hit")
                }, 100, "Ui.GamepadUi")))
        }
        static X_d() {
            var e = this.Y_d.GetLastFeedbackInfo();
            e ? this.K_d.PlayFeedback(e.Mode, e.Path) : this.K_d.StopFeedback()
        }
        static z_d(e) {
            var r = InputSettings_1.InputSettings.GetActionMappings(e);
            if (!(r.Num() <= 0)) {
                let a = !1,
                    t = !1;
                for (let e = r.Num() - 1; 0 <= e; e--) {
                    var o = r.Get(e)
                        .Key.KeyName.toString();
                    InputSettings_1.InputSettings.GetKey(o)
                        ?.IsGamepadKey && ("Gamepad_LeftTrigger" === o ? a = !0 : "Gamepad_RightTrigger" === o && (
                            t = !0))
                }
                return a && t ? 2 : a ? 0 : t ? 1 : void 0
            }
        }
        static eMg(e) {
            var r = InputSettings_1.InputSettings.GetAxisMappings(e);
            if (!(r.Num() <= 0)) {
                let a = !1,
                    t = !1;
                for (let e = r.Num() - 1; 0 <= e; e--) {
                    var o = r.Get(e)
                        .Key.KeyName.toString(),
                        i = InputSettings_1.InputSettings.GetKey(o);
                    i?.IsGamepadKey && ("Gamepad_LeftTriggerAxis" === o ? i.IsInputKeyDown() && (a = !0) :
                        "Gamepad_RightTriggerAxis" === o && i.IsInputKeyDown() && (t = !0))
                }
                return a && t ? 2 : a ? 0 : t ? 1 : void 0
            }
        }
        static tMg(e, a) {
            if (Info_1.Info.IsInGamepad()) return a ? this.eMg(e) : this.z_d(e)
        }
        static TryAddFeedbackReason(e, a) {
            var t, a = ConfigManager_1.ConfigManager.GamepadConfig?.GetPsFeedbackReason(a);
            a && (void 0 === (t = this.tMg(a.ActionName, a.IsAxis)) ? this.RemoveFeedbackReason(e) : this.J_d(e, t,
                a.FeedbackPath))
        }
        static J_d(e, a, t) {
            this.Y_d.AddFeedbackReason(e, a, t), this.X_d()
        }
        static RemoveFeedbackReason(e) {
            this.Y_d.RemoveFeedbackReason(e) && this.X_d()
        }
        static Q_d() {
            this.Y_d.ClearFeedbackReason(), this.X_d()
        }
        static PlayKuroForceFeedback(e, a, t, r, o, i) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 17, "PlayKuroForceFeedback", ["", e?.GetName()], [
                "bLooping", t
            ], ["reason", i]), Global_1.Global.CharacterController.PlayKuroForceFeedback(e, a, t, r, o)
        }
        static StopKuroForceFeedback(e, a) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 17, "StopKuroForceFeedback", ["", e?.GetName()]),
                Global_1.Global.CharacterController.StopKuroForceFeedback(e, a)
        }
        static async TriggerGamepadShakeEvent(e, a) {
            if (Info_1.Info.IsInGamepad() && Global_1.Global.CharacterController) {
                const s = a ?? {};
                if (s.GamepadShakeAsset = await this.LoadGamepadShakeAsset(e.KuroForceFeedbackEffect), s
                    .GamepadShakeAsset && s.GamepadShakeAsset.IsValid()) switch (e.GamepadShakeConfig.Type) {
                    case "Onetime":
                        s.Tag = FNameUtil_1.FNameUtil.GetDynamicFName(e.GamepadShakeConfig.GamepadShakeTag ??
                                LEVELEVENT_GAMEPAD_SHAKE), Global_1.Global.CharacterController
                            .PlayKuroForceFeedback(s.GamepadShakeAsset, s.Tag, !1, e.GamepadShakeConfig
                                .IsIgnoreTimeDilation ?? !0, !1);
                        break;
                    case "Continual":
                        s.Tag = FNameUtil_1.FNameUtil.GetDynamicFName(e.GamepadShakeConfig.GamepadShakeTag ??
                            LEVELEVENT_GAMEPAD_SHAKE);
                        var t = e.GamepadShakeConfig.IsIgnoreTimeDilation ?? !1;
                        Global_1.Global.CharacterController.PlayKuroForceFeedback(s.GamepadShakeAsset, s.Tag, e
                                .GamepadShakeConfig.IsLoop, t, !1), (t ? TimerSystem_1.GameplayTimerSystem :
                                TimerSystem_1.TimerSystem)
                            .Delay(() => {
                                Global_1.Global.CharacterController?.StopKuroForceFeedback(s
                                    .GamepadShakeAsset, s.Tag)
                            }, 1e3 * e.GamepadShakeConfig.Duration);
                        break;
                    case "Attenuated":
                        s.Tag = FNameUtil_1.FNameUtil.GetDynamicFName(LEVELEVENT_GAMEPAD_SHAKE);
                        var t = e.GamepadShakeConfig.CenterEntity,
                            r = await this.WCg(e.GamepadShakeConfig.ForceFeedbackAttenuation);
                        if (r) {
                            var o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
                            if (o && o.Valid && o.Entity?.Valid) {
                                o = o.Entity.GetComponent(1);
                                if (!o || !o.Owner) {
                                    Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                                        "执行行为LevelEventTriggerGamepadShake失败，找不到Attach的Actor", ["pbDataId",
                                            t
                                        ]);
                                    break
                                }
                                s.FeedbackComponent = UE.GameplayStatics.D_SpawnForceFeedbackAttached(s
                                    .GamepadShakeAsset, o.Owner.RootComponent, FNameUtil_1.FNameUtil.NONE, o
                                    .ActorLocation, o.ActorRotation, 1, !0, e.GamepadShakeConfig.IsLoop, 1,
                                    0, r, !0), TimerSystem_1.TimerSystem.Delay(() => {
                                    s.FeedbackComponent?.Stop()
                                }, 1e3 * e.GamepadShakeConfig.Duration)
                            } else {
                                if (e.GamepadShakeConfig.IsFollowEntityMovement) {
                                    Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                                        "执行行为LevelEventTriggerGamepadShake失败，找不到想要跟随的实体", ["pbDataId", t]);
                                    break
                                }
                                o = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(t);
                                if (!o || !o.Transform) {
                                    Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                                        "执行行为LevelEventTriggerGamepadShake失败，找不到实体配置", ["pbDataId", t]);
                                    break
                                }
                                if (s.FeedbackComponent = UE.GameplayStatics.D_SpawnForceFeedbackAtLocation(
                                        GlobalData_1.GlobalData.World, s.GamepadShakeAsset, Vector_1.Vector
                                        .ZeroVectorDouble, Rotator_1.Rotator.ZeroRotator, e.GamepadShakeConfig
                                        .IsLoop, 1, 0, r, !0), !s.FeedbackComponent?.IsValid()) return void(
                                    Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                                        "执行行为LevelEventTriggerGamepadShake，创建FeedbackComponent失败", [
                                            "pbDataId", t
                                        ]));
                                var i, r = new UE.TransformDouble(new UE.VectorDouble(o.Transform.Pos.X ?? 0, o
                                    .Transform.Pos.Y ?? 0, o.Transform.Pos.Z ?? 0));
                                o.Transform.Rot && ((i = Rotator_1.Rotator.Create())
                                    .Set(o.Transform.Rot?.Y ?? 0, o.Transform.Rot?.Z ?? 0, o.Transform.Rot
                                        ?.X ?? 0), r.SetRotation(new UE.Quat(i.ToUeRotator())));
                                const _ = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), r);
                                if (!_) return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                                    "执行行为LevelEventTriggerGamepadShake，创建Actor失败", ["pbDataId", t]));
                                _.GetComponentByClass(UE.SceneComponent.StaticClass()) || _.AddComponentByClass(
                                        UE.SceneComponent.StaticClass(), !1, MathUtils_1.MathUtils
                                        .DefaultTransform, !1), _.D_K2_SetActorTransform(r, !1, void 0, !0), s
                                    .FeedbackComponent.K2_AttachToComponent(_.RootComponent, FNameUtil_1
                                        .FNameUtil.NONE, 2, 2, 2, !0), GlobalData_1.GlobalData.IsPlayInEditor &&
                                    _.SetActorLabel("GamepadShakeAttenuatedActor_" + ++GamepadController.Qkg),
                                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 18,
                                        "执行行为LevelEventTriggerGamepadShake，触发了不跟随实体移动的距离衰减震动", ["pbDataId", t],
                                        ["ActorName", _.GetActorLabel()], ["ComponentRelativeLocation", s
                                            .FeedbackComponent.RelativeLocation
                                        ]), TimerSystem_1.TimerSystem.Delay(() => {
                                        s.FeedbackComponent?.Stop(), ActorSystem_1.ActorSystem.Put(
                                            "GamepadController.TriggerGamepadShakeEvent", _)
                                    }, 1e3 * e.GamepadShakeConfig.Duration)
                            }
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                            "执行行为LevelEventTriggerGamepadShake失败，找不到FeedbackAttenuationAsset", ["path", e
                                .GamepadShakeConfig.ForceFeedbackAttenuation
                            ]);
                        break;
                    case "Mp4":
                        GamepadController.JO0(s.GamepadShakeAsset, e.GamepadShakeConfig, s)
                } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                    "执行行为LevelEventTriggerGamepadShake失败，加载手柄震动资产失败")
            }
        }
        static TriggerGamepadShakeByQte(e, a) {
            var t = FNameUtil_1.FNameUtil.GetDynamicFName(QTE_GAMEPAD_SHAKE);
            switch (e) {
                case 0:
                case 1:
                    Global_1.Global.CharacterController?.PlayKuroForceFeedback(a, t, !1, !0, !1);
                    break;
                case 2:
                case 3:
                    Global_1.Global.CharacterController?.PlayKuroForceFeedback(a, t, !1, !1, !1)
            }
        }
        static StopQteGamepadShake(e, a) {
            var t = FNameUtil_1.FNameUtil.GetDynamicFName(QTE_GAMEPAD_SHAKE);
            Global_1.Global.CharacterController?.StopKuroForceFeedback(a, t)
        }
        static TriggerGamepadShakeByManipulatable(e) {
            var a = FNameUtil_1.FNameUtil.GetDynamicFName(MANIPULATABLE_GAMEPAD_SHAKE);
            Global_1.Global.CharacterController?.PlayKuroForceFeedback(e, a, !1, !1, !1)
        }
        static StopManipulatableGamepadShake(e) {
            var a = FNameUtil_1.FNameUtil.GetDynamicFName(MANIPULATABLE_GAMEPAD_SHAKE);
            Global_1.Global.CharacterController?.StopKuroForceFeedback(e, a)
        }
        static async LoadGamepadShakeAsset(e) {
            if (!StringUtils_1.StringUtils.IsBlank(e)) {
                const t = new CustomPromise_1.CustomPromise;
                return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.KuroForceFeedbackEffect, (e, a) => {
                    t.SetResult(e)
                }), t.Promise
            }
        }
        static JO0(e, a, t) {
            t.Tag = FNameUtil_1.FNameUtil.GetDynamicFName(LEVELEVENT_GAMEPAD_SHAKE);
            const r = a.ShakeScale ?? 1,
                o = e.Duration,
                i = a.FadeInConfig?.FadeInTime ?? 0,
                s = a.FadeOutConfig?.FadeOutTime ?? 0,
                _ = a.FadeInConfig?.FadeInCurve ?? "Insine",
                n = a.FadeOutConfig?.FadeOutCurve ?? "Outsine";
            a = (0 < i || 0 < s) && 0 < o;
            if (t.FeedbackComponent = UE.GameplayStatics.D_SpawnForceFeedbackAtLocation(GlobalData_1.GlobalData
                    .World, e, Vector_1.Vector.ZeroVectorDouble, Rotator_1.Rotator.ZeroRotator, !1, a && 0 < i ? 0 :
                    r, 0, void 0, !0), t.FeedbackComponent?.IsValid()) {
                if (a) {
                    const l = t.FeedbackComponent,
                        m = Date.now(),
                        d = () => {
                            if (l.IsValid()) {
                                var a = (Date.now() - m) / 1e3;
                                if (a >= o) l.Stop();
                                else {
                                    let e = r;
                                    0 < i && a < i && (e *= GamepadController.ZO0(_, a / i)), 0 < s && a > o - s &&
                                        (e *= GamepadController.ZO0(n, (o - a) / s)), l.SetIntensityMultiplier(e),
                                        TimerSystem_1.TimerSystem.Delay(d, MP4_GAMEPAD_SHAKE_TICK_MS)
                                }
                            }
                        };
                    TimerSystem_1.TimerSystem.Delay(d, MP4_GAMEPAD_SHAKE_TICK_MS)
                }
            } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
                "执行行为LevelEventTriggerGamepadShake失败，MP4手柄震动创建FeedbackComponent失败")
        }
        static ZO0(e, a) {
            var t = Math.max(0, Math.min(1, a));
            switch (e) {
                case "Insine":
                    return 1 - Math.cos(t * Math.PI / 2);
                case "Outsine":
                    return Math.sin(t * Math.PI / 2);
                default:
                    return t
            }
        }
        static async WCg(e) {
            const t = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.ForceFeedbackAttenuation, (e, a) => {
                t.SetResult(e)
            }), t.Promise
        }
    }(exports.GamepadController = GamepadController)
    .XKt = [], GamepadController.$Kt = [], GamepadController.Y_d = new GamepadPsFeedbackData_1.GamepadPsFeedbackData,
    GamepadController.K_d = new GamepadPsFeedbackModule_1.GamepadPsFeedbackModule, GamepadController.cWm =
    new GamepadPsFeedbackListenTagModule_1.GamepadPsFeedbackListenTagModule, GamepadController.Qkg = 0;
//# sourceMappingURL=GamepadController.js.map

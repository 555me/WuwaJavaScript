"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TeleportSeamlessHelper = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    CameraController_1 = require("../../Camera/CameraController"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    CustomMovementDefine_1 = require("../../NewWorld/Character/Common/Component/Move/CustomMovementDefine"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    SeamlessTravelKeepKite_1 = require("../SeamlessTravel/SeamlessTravelKeepKite"),
    SeamlessTravelKeepMovementMode_1 = require("../SeamlessTravel/SeamlessTravelKeepMovementMode"),
    SeamlessTravelPostProcess_1 = require("../SeamlessTravel/SeamlessTravelPostProcess"),
    SeamlessTravelSceneEffect_1 = require("../SeamlessTravel/SeamlessTravelSceneEffect"),
    SeamlessTravelScreenEffect_1 = require("../SeamlessTravel/SeamlessTravelScreenEffect"),
    SeamlessTravelTreadmill_1 = require("../SeamlessTravel/SeamlessTravelTreadmill"),
    TeleportContextHolder_1 = require("./TeleportContextHolder");
class TeleportSeamlessHelper extends TeleportContextHolder_1.TeleportContextHolder {
    async SeamlessTeleportPreStart() {
        const t = ModelManager_1.ModelManager.TeleportModel;
        this.TeleportContext.SeamlessEndHandle && (TimerSystem_1.GameplayTimerSystem.Remove(this.TeleportContext
                .SeamlessEndHandle), this.TeleportContext.SeamlessEndHandle = void 0), this.TeleportContext
            .InitSeamlessContext(), this.TeleportContext.IsInSeamlessTeleport = !0, ModelManager_1.ModelManager
            .SceneTeamModel.LoadTeamPromise && (Log_1.Log.CheckInfo() && Log_1.Log.Info("SeamlessTravel", 39,
                    "[传送:等待当前正在加载的编队(开始)]"), await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise
                .Promise, Log_1.Log.CheckInfo()) && Log_1.Log.Info("SeamlessTravel", 39,
            "[传送:等待当前正在加载的编队(完成)]");
        var e, o = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity;
        this.TeleportContext.UseTreadmill = !1, this.TeleportContext.UseKeepKite = !1, this.TeleportContext
            .UseKeepMovementMode = !1;
        let s = void 0,
            r = void 0;
        o?.Valid && (this.TeleportContext.SeamlessConfig?.KeepMovementStateFeatures?.KeepKite && (e = o
                    .GetComponent(110))
                ?.GetIsHooking() && "KiteHook" === e.GetCurrentTarget()
                ?.GetHookInteractType() && (this.TeleportContext.UseKeepKite = !0), this.TeleportContext
                .UseKeepKite ? (this.TeleportContext.UseKeepMovementMode = !0, s = 6, r = CustomMovementDefine_1
                    .CUSTOM_MOVEMENTMODE_KITE) : this.TeleportContext.SeamlessConfig
                ?.KeepMovementStateFeatures && (e = SeamlessTravelKeepMovementMode_1
                    .SeamlessTravelKeepMovementMode.GetCurrentKeepableMovementMode(this.TeleportContext
                        .SeamlessConfig)) && (this.TeleportContext.UseKeepMovementMode = !0, s = e[0], r = e[
                1]), this.TeleportContext.SeamlessConfig?.LeastTime) && (this.TeleportContext
                .UseKeepMovementMode ? this.TeleportContext.UseTreadmill = !1 : this.TeleportContext
                .UseTreadmill = !0), this.TeleportContext.UseTreadmill && (this.TeleportContext.Treadmill =
                new SeamlessTravelTreadmill_1.SeamlessTravelTreadmill, Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Teleport", 39, "传送:地板资产加载(开始)"), this.TeleportContext.Treadmill.Init(this.TeleportContext
                    .SeamlessConfig, e => {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39, "传送:地板资产加载(完成)"), this
                            .TeleportContext.TreadmillLoaded?.SetResult(e);
                        e = Vector_1.Vector.Create();
                        this.TeleportContext.SeamlessConfig?.IsTeleportInPlace ? e.DeepCopy(t.StartPosition) : (
                                e.DeepCopy(t.TargetPosition), e.Z += SeamlessTravelTreadmill_1
                                .DEFAULT_SEAMLESS_TRANSITION_HEIGHT), this.TeleportContext.Treadmill
                            .ResetLockOnLocation(e, t.StartGravityDirect)
                    })), this.TeleportContext.UseKeepMovementMode && (this.TeleportContext.KeepMovementMode =
                new SeamlessTravelKeepMovementMode_1.SeamlessTravelKeepMovementMode, this.TeleportContext
                .KeepMovementMode.SetInitDataWithTargetMode(s, r), this.TeleportContext.KeepMovementMode.Init(
                    this.TeleportContext.SeamlessConfig, () => {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50, "传送:保持运动模式开始"), this
                            .TeleportContext.KeepMovementMode?.AppearEffect()
                    })), this.TeleportContext.UseKeepKite && (e = (o?.GetComponent(110))
                ?.GetCurrentTargetEntity()
                ?.Entity, this.TeleportContext.KeepKite = new SeamlessTravelKeepKite_1.SeamlessTravelKeepKite,
                e && o ? (this.TeleportContext.KeepKite.SetInitData(e, o), Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("SeamlessTravel", 39, "传送:风筝资产加载(开始)"), this.TeleportContext.KeepKite.Init(this
                        .TeleportContext.SeamlessConfig, t => {
                            Log_1.Log.CheckInfo() && Log_1.Log.Info("SeamlessTravel", 39, "传送:风筝资产加载(完成)"),
                                Log_1.Log.CheckInfo() && Log_1.Log.Info("SeamlessTravel", 50, "传送:伪风筝显形(开始)"),
                                this.TeleportContext.KeepKite?.AppearEffect(e => {
                                    Log_1.Log.CheckInfo() && Log_1.Log.Info("SeamlessTravel", 50,
                                            "传送:伪风筝显形(完成)"), this.TeleportContext.KeepMovementMode
                                        ?.CheckAndKeepMoveState(), this.TeleportContext.KiteAppeared
                                        ?.SetResult(t)
                                })
                        })) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SeamlessTravel", 39, "传送:风筝表现失败，关联实体出错",
                        ["HookTargetEntityValid", !!e?.Valid], ["TargetEntityValid", !!o?.Valid]), this
                    .TeleportContext.UseKeepKite = !1)), this.TeleportContext.SeamlessConfig
            ?.TransitionWeatherDaPath && (this.TeleportContext.PostProcess = new SeamlessTravelPostProcess_1
                .SeamlessTravelPostProcess, Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39,
                    "传送:后处理资产加载(开始)"), this.TeleportContext.PostProcess.Init(this.TeleportContext
                    .SeamlessConfig, e => {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39, "传送:后处理资产加载(完成)"), e ? (Log_1
                            .Log.CheckInfo() && Log_1.Log.Info("Teleport", 50, "传送:后处理混入(开始)"), this
                            .TeleportContext.PostProcess?.AppearEffect(e => {
                                Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50, "传送:后处理混入(完成)"),
                                    this.TeleportContext.PostProcessBlendedIn?.SetResult(e)
                            })) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Teleport", 39,
                            "传送:后处理资产加载(失败)"), this.TeleportContext.PostProcessBlendedIn?.SetResult(!1))
                    })), this.TeleportContext.SeamlessConfig?.EffectPath && (this.TeleportContext.ScreenEffect =
                new SeamlessTravelScreenEffect_1.SeamlessTravelScreenEffect, Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Teleport", 39, "传送:屏幕特效资产加载(开始)"), this.TeleportContext.ScreenEffect.Init(this
                    .TeleportContext.SeamlessConfig, e => {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39, "传送:屏幕特效资产加载(完成)"), e ? (Log_1
                            .Log.CheckInfo() && Log_1.Log.Info("Teleport", 39, "传送:屏幕特效Start(开始)"), this
                            .TeleportContext.ScreenEffect?.AppearEffect(e => {
                                Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39,
                                        "传送:屏幕特效Start(完成)"), this.TeleportContext.ScreenEffectStarted
                                    .SetResult(e)
                            })) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Teleport", 39,
                            "传送:屏幕特效资产加载(失败)"), this.TeleportContext.ScreenEffectStarted.SetResult(!1))
                    })), this.TeleportContext.SeamlessConfig?.SceneEffectDaPath && (this.TeleportContext
                .SceneEffect = new SeamlessTravelSceneEffect_1.SeamlessTravelSceneEffect, Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Teleport", 39, "传送:场景特效资产加载(开始)"), this.TeleportContext.SceneEffect
                .Init(this.TeleportContext.SeamlessConfig, e => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39, "传送:场景特效资产加载(完成)"), e ? (Log_1
                        .Log.CheckInfo() && Log_1.Log.Info("Teleport", 39, "传送:场景特效Start(开始)"), this
                        .TeleportContext.SceneEffect?.AppearEffect(e => {
                            Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39,
                                    "传送:场景特效Start(完成)"), this.TeleportContext.SceneEffectStarted
                                .SetResult(e)
                        })) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Teleport", 39,
                        "传送:场景特效资产加载(失败)"), this.TeleportContext.SceneEffectStarted.SetResult(!1))
                })), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(4, [12, 24])
    }
    async SeamlessTeleportStart() {
        InputDistributeController_1.InputDistributeController.RefreshInputTag(), this.TeleportContext
            .SeamlessConfig?.EffectPath && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50,
                    "传送:等待屏幕特效Start(开始)"), await this.TeleportContext.ScreenEffectStarted.Promise, Log_1.Log
                .CheckInfo()) && Log_1.Log.Info("Teleport", 50, "传送:等待屏幕特效Start(完成)"), this.TeleportContext
            .SeamlessConfig?.SceneEffectDaPath && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50,
                    "传送:等待场景特效Start(开始)"), await this.TeleportContext.SceneEffectStarted.Promise, Log_1.Log
                .CheckInfo()) && Log_1.Log.Info("Teleport", 50, "传送:等待场景特效Start(完成)"), this.TeleportContext
            .SeamlessConfig?.TransitionWeatherDaPath && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39,
                    "传送:等待后处理混入(开始)"), await this.TeleportContext.PostProcessBlendedIn.Promise, Log_1.Log
                .CheckInfo()) && Log_1.Log.Info("Teleport", 39, "传送:等待后处理混入(完成)"), this.TeleportContext
            .UseKeepKite && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39, "传送:等待风筝出现(开始)"),
                await this.TeleportContext.KiteAppeared.Promise, Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                "Teleport", 39, "传送:等待风筝出现(完成)");
        const o = () => {
            var e = this.TeleportContext.SeamlessConfig.LeastTime * MathUtils_1.MathUtils
                .SecondToMillisecond;
            e < TimerSystem_1.MIN_TIME ? this.TeleportContext.LeastTimeFinished?.SetResult(!0) :
                TimerSystem_1.GameplayTimerSystem.Delay(() => {
                    this.TeleportContext.LeastTimeFinished?.SetResult(!0)
                }, e)
        };
        this.TeleportContext.UseTreadmill ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50,
                "传送:等待地板资产加载完成(开始)"), await this.TeleportContext.TreadmillLoaded.Promise, Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Teleport", 50, "传送:等待地板资产加载完成(完成)"), TimerSystem_1
            .GameplayTimerSystem.Next(() => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50, "传送:地板显形(开始)"), this
                    .TeleportContext.Treadmill.AppearEffect(() => {
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50, "传送:地板显形(完成)"), this
                            .TeleportContext.TreadmillAppeared?.SetResult(!0), o()
                    });
                var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity.GetComponent(
                        3),
                    t = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity
                        .GetComponent(191)
                        ?.StopModelBuffer(), Vector_1.Vector.Create());
                this.TeleportContext.Treadmill.GetLockOnLocation(t), Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("Teleport", 39, "无缝传送:计算中间场景信息", ["角色中间位置", t], ["角色当前旋转", e
                        .ActorRotationProxy
                    ], ["相机当前旋转", CameraController_1.CameraController.MainModel.FightCamera
                        .LogicComponent.CameraRotation
                    ]), e.TeleportAndFindStandLocation(t), CameraController_1.CameraController.MainModel
                    .FightCamera.LogicComponent.ResetFightCameraLogic(!1, !0)
            })) : o()
    }
    async SeamlessTeleportPreEnd() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50, "传送:等待过渡最小停留时长(开始)"), await this.TeleportContext
            .LeastTimeFinished.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50,
                "传送:等待过渡最小停留时长(完成)"), this.TeleportContext.UseTreadmill && (Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Teleport", 50, "传送:地板隐形(开始)"), this.TeleportContext.Treadmill.DisappearEffect(() => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50, "传送:地板隐形(完成)"), this
                        .TeleportContext.TreadmillDisappeared.SetResult(!0)
                }), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50, "传送:等待地板隐形(开始)"), await this
                .TeleportContext.TreadmillDisappeared.Promise, Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                "Teleport", 50, "传送:等待地板隐形(完成)")
    }
    async SeamlessTeleportEnd() {
        this.TeleportContext.IsInSeamlessTeleport && (this.TeleportContext.SeamlessConfig?.EffectPath && (Log_1
                .Log.CheckInfo() && Log_1.Log.Info("Teleport", 39, "传送:屏幕特效结束(开始)"), this.TeleportContext
                .ScreenEffect?.DisappearEffect(e => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39, "传送:屏幕特效结束(完成)"), this
                        .TeleportContext.ScreenEffectEnded?.SetResult(e)
                })), this.TeleportContext.SeamlessConfig?.SceneEffectDaPath && (Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("Teleport", 39, "传送:屏幕特效结束(开始)"), this.TeleportContext.SceneEffect
                ?.DisappearEffect(e => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39, "传送:屏幕特效结束(完成)"), this
                        .TeleportContext.SceneEffectEnded?.SetResult(e)
                })), this.TeleportContext.SeamlessConfig?.TransitionWeatherDaPath && (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Teleport", 50, "传送:后处理混出(开始)"), this.TeleportContext.PostProcess
                ?.DisappearEffect(e => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50, "传送:后处理混出(完成)"), this
                        .TeleportContext.PostProcessBlendedOut?.SetResult(e)
                })), this.TeleportContext.SeamlessConfig?.TransitionWeatherDaPath && (Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Teleport", 39, "传送:等待后处理混出(开始)"), await this.TeleportContext
                .PostProcessBlendedOut.Promise, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Teleport", 39,
                "传送:等待后处理混出(完成)"), this.TeleportContext.SeamlessConfig?.EffectPath && await this
            .TeleportContext.ScreenEffectEnded?.Promise, this.TeleportContext.SeamlessConfig
            ?.SceneEffectDaPath && await this.TeleportContext.SceneEffectEnded?.Promise, this
            .TeleportContext.UseKeepKite && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 39,
                "传送:保持风筝关闭"), this.TeleportContext.KeepKite?.DisappearEffect()), this.TeleportContext
            .UseKeepMovementMode && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Teleport", 39,
                "传送:保持运动模式关闭"), this.TeleportContext.KeepMovementMode?.DisappearEffect()), this
            .FinishSeamlessTeleport())
    }
    FinishSeamlessTeleport() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SeamlessTravelFinishBeforeShowUI),
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(4),
            InputDistributeController_1.InputDistributeController.RefreshInputTag(), this.TeleportContext
            .IsInSeamlessTeleport && (this.TeleportContext.Treadmill?.Destroy(), this.TeleportContext
                .Treadmill = void 0, this.TeleportContext.PostProcess?.Destroy(), this.TeleportContext
                .PostProcess = void 0, this.TeleportContext.ScreenEffect?.Destroy(), this.TeleportContext
                .ScreenEffect = void 0, this.TeleportContext.SceneEffect?.Destroy(), this.TeleportContext
                .SceneEffect = void 0, this.TeleportContext.KeepKite?.Destroy(), this.TeleportContext.KeepKite =
                void 0, this.TeleportContext.KeepMovementMode?.Destroy(), this.TeleportContext
                .KeepMovementMode = void 0, this.TeleportContext.UseTreadmill = !1, this.TeleportContext
                .UseKeepKite = !1, this.TeleportContext.UseKeepMovementMode = !1, this.TeleportContext
                .SeamlessEndHandle = void 0, this.TeleportContext.IsInSeamlessTeleport = !1, this
                .TeleportContext.SeamlessConfig = void 0, InputDistributeController_1.InputDistributeController
                .RefreshInputTag())
    }
}
exports.TeleportSeamlessHelper = TeleportSeamlessHelper;
//# sourceMappingURL=TeleportSeamlessHelper.js.map

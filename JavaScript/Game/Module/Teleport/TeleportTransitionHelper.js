"use strict";
var __decorate = this && this.__decorate || function (o, e, r, t) {
    var a, l = arguments.length,
        i = l < 3 ? e : null === t ? t = Object.getOwnPropertyDescriptor(e, r) : t;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(o, e, r, t);
    else
        for (var n = o.length - 1; 0 <= n; n--)(a = o[n]) && (i = (l < 3 ? a(i) : 3 < l ? a(e, r, i) : a(e, r)) ||
            i);
    return 3 < l && i && Object.defineProperty(e, r, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TeleportTransitionHelper = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    CameraUtility_1 = require("../../Camera/CameraUtility"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelLoadingController_1 = require("../LevelLoading/LevelLoadingController"),
    PlotData_1 = require("../Plot/PlotData"),
    TeleportContextHolder_1 = require("./TeleportContextHolder");
class TeleportTransitionHelper extends TeleportContextHolder_1.TeleportContextHolder {
    async PlayTeleportTransition() {
        var o = this.TeleportContext.Option;
        switch (this.TeleportContext.ServerReason) {
            case Protocol_1.Aki.Protocol.v4s.Proto_Rouge:
            case Protocol_1.Aki.Protocol.v4s.Proto_AbyssTeleport:
                break;
            case Protocol_1.Aki.Protocol.v4s.SL_:
            case Protocol_1.Aki.Protocol.v4s.Xvs:
            case Protocol_1.Aki.Protocol.v4s.Proto_TeleportVehicle:
                await this.$lm();
                break;
            case Protocol_1.Aki.Protocol.v4s.Proto_Transfer:
                o && 0 !== o.p5n ? await this.$lm() : await LevelLoadingController_1.LevelLoadingController
                    .WaitOpenLoading(6, 1);
                break;
            case Protocol_1.Aki.Protocol.v4s.Proto_GravityFlip:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 31, "传送:重力翻转传送开始");
                break;
            case Protocol_1.Aki.Protocol.v4s.Proto_Drown:
                await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, 2);
                break;
            case Protocol_1.Aki.Protocol.v4s.Proto_Fall:
                await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, 3, "Proto_Fall");
                break;
            case Protocol_1.Aki.Protocol.v4s.Proto_FlowStart:
                await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, 2);
                break;
            case Protocol_1.Aki.Protocol.v4s.Proto_BtRollbackFailed:
                o?.p5n === Protocol_1.Aki.Protocol.p5n.Proto_FadeInScreen ? await LevelLoadingController_1
                    .LevelLoadingController.WaitOpenLoading(6, 3, "Proto_BtRollbackFailed") :
                    await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, this.KIo());
                break;
            default:
                o && 0 !== o.p5n ? await this.$lm() : await LevelLoadingController_1.LevelLoadingController
                    .WaitOpenLoading(6, 1)
        }
        return !0
    }
    async WaitTeleportTransition() {
        switch (this.TeleportContext.ServerReason) {
            case Protocol_1.Aki.Protocol.v4s.Proto_Fall:
                await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(6, "Proto_Fall");
                break;
            case Protocol_1.Aki.Protocol.v4s.SL_:
            case Protocol_1.Aki.Protocol.v4s.Xvs:
            case Protocol_1.Aki.Protocol.v4s.Proto_Transfer:
            case Protocol_1.Aki.Protocol.v4s.Proto_TeleportVehicle:
                await this.Wlm(this.TeleportContext.Option);
                break;
            case Protocol_1.Aki.Protocol.v4s.Proto_GravityFlip:
                CameraUtility_1.CameraUtility.ResetFocus(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport",
                    31, "传送:重力翻转传送完成");
                break;
            default:
                await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(6)
        }
        return !0
    }
    async $lm() {
        var o = this.TeleportContext.Option;
        if (o) switch (o.p5n) {
            case Protocol_1.Aki.Protocol.p5n.Proto_PlayMp4:
                await this.PlayTransitionMp4(o.q$_);
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_CenterText:
                await TeleportTransitionHelper.PlayTransitionCenterText(o.E5n, !1);
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_PlayEffect:
                TeleportTransitionHelper.PlayTransitionEffect(o.q$_);
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_Seamless:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 50, "TransitionType.Seamless开始"),
                    await this.TeleportContext.TeleportSeamlessHelper?.SeamlessTeleportPreStart();
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_FadeInScreen:
                await TeleportTransitionHelper.PlayTransitionFadeInScreen(o.EIl);
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_WithCharacterDisplay:
                await TeleportTransitionHelper.PlayTransitionCharacterDisplay(o.Th1?.bh1);
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_WithCustomLoading:
                await TeleportTransitionHelper.PlayTransitionCustomLoading(o.zed?.v9n);
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_WithSpine:
                await TeleportTransitionHelper.PlayTransitionSpecial(o.Lxd);
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_WithSpecialCustomLoading:
                await TeleportTransitionHelper.PlayTransitionSpecialCustomLoading(o.Qum);
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_PlayFlow: {
                const e = this.TeleportContext.CgTeleportCompleted;
                await TeleportTransitionHelper.PlayTransitionWithPlayFlow(o.Rp0, () => {
                    e?.SetResult(!0)
                });
                break
            }
            default:
                await this.PlayTransitionFallback()
        } else await this.PlayTransitionFallback()
    }
    async Wlm(o) {
        if (o) switch (o.p5n) {
            case Protocol_1.Aki.Protocol.p5n.Proto_PlayMp4:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 45, "等待传送过渡: 播放MP4"), await this
                    .TeleportContext.CgTeleportCompleted?.Promise, await LevelLoadingController_1
                    .LevelLoadingController.WaitCloseLoading(7), ModelManager_1.ModelManager.GameModeModel
                    .PlayTravelMp4 = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 45,
                        "等待传送过渡完成: 播放MP4");
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_CenterText:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 45, "等待传送过渡: 黑幕白字"), await this
                    .TeleportContext.CgTeleportCompleted?.Promise, await LevelLoadingController_1
                    .LevelLoadingController.WaitCloseLoading(7), ModelManager_1.ModelManager.GameModeModel
                    .UseShowCenterText = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 45,
                        "等待传送过渡完成: 黑幕白字");
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_PlayEffect:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 45, "等待传送过渡完成: PlayEffect");
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_Seamless:
                await this.TeleportContext.TeleportSeamlessHelper?.SeamlessTeleportEnd();
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_FadeInScreen:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 45, "等待传送过渡: 纯黑幕"),
                    await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(7),
                    ModelManager_1.ModelManager.GameModeModel.UseAsBlackScreen = !1, ModelManager_1
                    .ModelManager.GameModeModel.BlackScreenColor = IAction_1.EFadeInScreenShowType.Black,
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 45, "等待传送过渡完成: 纯黑幕");
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_WithSpine:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 87, "等待传送过渡: 特殊过度效果"),
                    await ControllerHolder_1.ControllerHolder.SpecialTransitionController
                    .CloseSpecialTransitionLoading(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport",
                        87, "等待传送过渡完成: 特殊过度效果");
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_PlayFlow:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 74, "等待传送过渡: 播放剧情"), await this
                    .TeleportContext.CgTeleportCompleted?.Promise, await TeleportTransitionHelper
                    .WaitPlayFlowFadeOut(o.Rp0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 74,
                        "等待传送过渡完成: 播放剧情");
                break;
            default:
                await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(6)
        } else await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(6)
    }
    async PlayTransitionFallback() {
        var o = this.KIo();
        this.TeleportContext.DisableAutoFade && 3 === o || await LevelLoadingController_1.LevelLoadingController
            .WaitOpenLoading(6, o)
    }
    async PlayTransitionMp4(e) {
        ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = !1, e.WNc ? (
                ModelManager_1.ModelManager.GameModeModel.Mp4FadeOutScreenColor = e.QNc?.$Nc === Protocol_1.Aki
                .Protocol.QNc.Proto_Mp4BackgroundColorWhite ? IAction_1.EMovieBackgroundType.White : IAction_1
                .EMovieBackgroundType.Black, await LevelLoadingController_1.LevelLoadingController
                .WaitOpenLoading(6, 3, "Teleport_PlayMp4_" + e.y5n, 1, e.QNc?.HNc === Protocol_1.Aki.Protocol
                    .QNc.Proto_Mp4BackgroundColorWhite ? IAction_1.EFadeInScreenShowType.White : IAction_1
                    .EFadeInScreenShowType.Black, !1, !1, void 0, !0), ModelManager_1.ModelManager.GameModeModel
                .NeedOpenBlackScreenWhenTeleportDungeon = !0) : ModelManager_1.ModelManager.GameModeModel
            .NeedOpenBlackScreenWhenTeleportDungeon = !1, ModelManager_1.ModelManager.GameModeModel
            .PlayTravelMp4 = !0, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(18, 5,
                void 0, e.y5n, () => {
                    var o = Protocol_1.Aki.Protocol.D$_.create();
                    o.x$_ = e.y5n, Net_1.Net.Call(17997, o, o => {
                        o && o.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckInfo() && Log_1
                            .Log.Info("Teleport", 45, "播放CG完成请求失败", ["ErrorCode", o.Cvs]), this
                            .TeleportContext.CgTeleportCompleted?.SetResult(!0)
                    })
                }, this.TeleportContext.ServerReason === Protocol_1.Aki.Protocol.v4s.Xvs)
    }
    static async PlayTransitionCenterText(o, e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 45, "TransitionType.CenterText开始"), e && (
                ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = e), ModelManager_1
            .ModelManager.GameModeModel.UseShowCenterText = !0, o ? ModelManager_1.ModelManager.PlotModel
            .PlayFlow = new PlotData_1.PlotFlow(o.v5n, o.M5n, o.S5n) : Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "Teleport", 45, "TransitionFlow为空"), await LevelLoadingController_1.LevelLoadingController
            .WaitOpenLoading(7, 0), ModelManager_1.ModelManager.PlotModel.ShowCenterTextForTeleport()
    }
    static PlayTransitionEffect(o) {
        "" !== o.y5n && ModelManager_1.ModelManager.ScreenEffectModel?.PlayScreenEffect(o.y5n, "Teleport")
    }
    static async PlayTransitionFadeInScreen(o) {
        ModelManager_1.ModelManager.GameModeModel.UseAsBlackScreen = !0, ControllerHolder_1.ControllerHolder
            .BlackScreenFadeController.NeedGuarantee = !1, ModelManager_1.ModelManager.GameModeModel
            .BlackScreenColor = 0 === o ? IAction_1.EFadeInScreenShowType.White : IAction_1
            .EFadeInScreenShowType.Black, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(
                7, 3, "Teleport_FadeInScreen", 1, ModelManager_1.ModelManager.GameModeModel.BlackScreenColor, !
                1, !1, void 0, !0)
    }
    static async PlayTransitionCharacterDisplay(o) {
        ModelManager_1.ModelManager.LoadingModel?.SetRoleLoadingConfig(o), await LevelLoadingController_1
            .LevelLoadingController.WaitOpenLoading(6, 1)
    }
    static async PlayTransitionCustomLoading(o) {
        ModelManager_1.ModelManager.LoadingModel?.SetSpecifiedLoadingConfigId(o), await LevelLoadingController_1
            .LevelLoadingController.WaitOpenLoading(6, 1)
    }
    static async PlayTransitionSpecialCustomLoading(o) {
        ModelManager_1.ModelManager.LoadingModel?.SetSpecialCustomLoadingInfo(o), await LevelLoadingController_1
            .LevelLoadingController.WaitOpenLoading(6, 1)
    }
    static async PlayTransitionSpecial(o, e) {
        if (o) {
            ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = !1;
            try {
                await ControllerHolder_1.ControllerHolder.SpecialTransitionController
                    .OpenSpecialTransitionLoadingByTeleportPb(o)
            } catch (o) {
                o instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Teleport", 87,
                        "TeleportWithSpecialTransition执行异常", o, ["error", o.message], ["tag", e]) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("Teleport", 87, "TeleportWithSpecialTransition执行异常", [
                        "error", o
                    ], ["tag", e])
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 87, "TransitionWithSpineLoadingPb为空", [
            "tag", e
        ])
    }
    static ParseTeleportTransitionOptionToPb(o) {
        var e, r = Protocol_1.Aki.Protocol.t4s.create();
        switch (o?.Type) {
            case IAction_1.ETeleportTransitionType.PlayMp4:
                r.p5n = Protocol_1.Aki.Protocol.p5n.Proto_PlayMp4, r.q$_.y5n = o.Mp4Path;
                break;
            case IAction_1.ETeleportTransitionType.PlayEffect:
                r.p5n = Protocol_1.Aki.Protocol.p5n.Proto_PlayEffect, r.q$_.y5n = o.EffectDaPath;
                break;
            case IAction_1.ETeleportTransitionType.CenterText:
                r.p5n = Protocol_1.Aki.Protocol.p5n.Proto_CenterText, r.E5n = Protocol_1.Aki.Protocol.M4s
                    .create(), r.E5n.M5n = o.CenterTextFlow.FlowId, r.E5n.v5n = o.CenterTextFlow.FlowListName, r
                    .E5n.S5n = o.CenterTextFlow.StateId;
                break;
            case IAction_1.ETeleportTransitionType.Seamless:
                if (r.p5n = Protocol_1.Aki.Protocol.p5n.Proto_Seamless, r.R$s = Protocol_1.Aki.Protocol.w$s
                    .create(), r.R$s.ra1 = !!o.IsTeleportInPlace, r.R$s.oa1 = o.TransitionWeatherDaPath, r.R$s
                    .D$s = o.EffectDaPath, r.R$s.A$s = o.LeastTime, r.R$s.U$s = o.EffectExpandTime, r.R$s.P$s =
                    o.EffectCollapseTime, r.R$s.ra1 = !!o.IsTeleportInPlace, r.R$s.cta = !!o.FloorSettings, o
                    .FloorSettings && ((e = Protocol_1.Aki.Protocol.Eta.create())
                        .Cta = o.FloorSettings.MaterialPath, e.mta = o.FloorSettings.MeshPath, e.gta = o
                        .FloorSettings.Scale.X ?? 1, e.fta = o.FloorSettings.Scale.Y ?? 1, e.vta = o
                        .FloorSettings.ShowTime, e.pta = o.FloorSettings.DisappearTime, r.R$s.dta = e), o
                    .KeepMovementStates?.length) {
                    var t = [];
                    for (const a of o.KeepMovementStates) "Kite" === a && t.push(Protocol_1.Aki.Protocol.xG1
                        .Proto_Kite);
                    r.R$s.PG1 = t
                }
                break;
            case IAction_1.ETeleportTransitionType.FadeInScreen:
                r.p5n = Protocol_1.Aki.Protocol.p5n.Proto_FadeInScreen, r.EIl = o.ScreenType === IAction_1
                    .EFadeInScreenShowType.Black ? 1 : 0;
                break;
            case IAction_1.ETeleportTransitionType.CustomScreen:
                this.sOd(r, o);
                break;
            case IAction_1.ETeleportTransitionType.SpecialCustomLoading:
                this.fpm(r, o);
                break;
            default:
                r.p5n = Protocol_1.Aki.Protocol.p5n.Proto_Empty
        }
        return r
    }
    static sOd(o, e) {
        o.p5n = Protocol_1.Aki.Protocol.p5n.Proto_WithSpine, o.Lxd = Protocol_1.Aki.Protocol.Lxd.create(), o.Lxd
            .Pxd = Protocol_1.Aki.Protocol.Pxd.create(), e.ScreenType.Type === IAction_1.ECustomScreenType
            .Spine ? (o.Lxd.Pxd.xxd = Protocol_1.Aki.Protocol.xxd.create())
            .kxd = e.ScreenType.SpineId : e.ScreenType.Type === IAction_1.ECustomScreenType.BackgroundImage && (
                (o.Lxd.Pxd.Bxd = Protocol_1.Aki.Protocol.Bxd.create())
                .Oxd = e.ScreenType.BackgroundImagePath), e.FadeInEffect && (o.Lxd.Axd = Protocol_1.Aki.Protocol
                .Axd.create()), e.FadeOutEffect && (o.Lxd.Dxd = Protocol_1.Aki.Protocol.Dxd.create()), e
            .KeepTime && (o.Lxd.Zps = e.KeepTime), e.CustomShowUi && (o.Lxd.Uxd = Protocol_1.Aki.Protocol.Uxd
                .create()), e.StartAkEvent && (o.Lxd.DWf = e.StartAkEvent)
    }
    static fpm(o, e) {
        o.p5n = Protocol_1.Aki.Protocol.p5n.Proto_WithSpecialCustomLoading, o.Qum = Protocol_1.Aki.Protocol.Qum
            .create(), e.LoadingType && (o.Qum.Kum = Protocol_1.Aki.Protocol.Kum.create(), o.Qum.Kum.Xum = e
                .LoadingType.LoadingId)
    }
    static async PlayTransitionWithPlayFlow(o, e) {
        var r, t;
        o && o.Lp0 ? (void 0 !== (r = o.Axd?.jxd)
            ?.$xd && (t = 0 === r.Hxd ? IAction_1.EFadeInScreenShowType.White : IAction_1
                .EFadeInScreenShowType.Black, await LevelLoadingController_1.LevelLoadingController
                .WaitOpenLoading(7, 3, "Teleport_PlayFlow_FadeIn", r.$xd, t)), ControllerHolder_1
            .ControllerHolder.FlowController.StartFlowForTeleportTransition(o.Lp0.v5n, o.Lp0.M5n, o.Lp0.S5n,
                e), void 0 !== (t = r?.Wxd) && LevelLoadingController_1.LevelLoadingController.CloseLoading(
                7, "Teleport_PlayFlow_FadeIn", void 0, t)) : (Log_1.Log.CheckError() && Log_1.Log.Error(
            "Teleport", 74, "传送过渡播放剧情: Proto_PlayFlowPb不合法"), e())
    }
    static async WaitPlayFlowFadeOut(o) {
        var e, o = o?.Dxd?.Qxd;
        void 0 !== o?.$xd && (e = 0 === o.Hxd ? IAction_1.EFadeInScreenShowType.White : IAction_1
                .EFadeInScreenShowType.Black, await LevelLoadingController_1.LevelLoadingController
                .WaitOpenLoading(7, 3, "Teleport_PlayFlow_FadeOut", o.$xd, e), void 0 !== o.Wxd) &&
            LevelLoadingController_1.LevelLoadingController.CloseLoading(7, "Teleport_PlayFlow_FadeOut", void 0,
                o.Wxd)
    }
    KIo() {
        var o, e;
        return ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || Global_1.Global
            .BaseCharacter?.IsValid() && (o = Global_1.Global.BaseCharacter.CharacterActorComponent, o = UE
                .VectorDouble.Dist(o.ActorLocation, this.TeleportContext.TargetPosition), e = CommonParamById_1
                .configCommonParamById.GetIntConfig("TeleportRatingRange"), Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Teleport", 79, "QueryDefaultTeleportMode", ["threshold", e]), o < e) ? 3 : 2
    }
}
__decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 79, "传送过渡: 默认")], TeleportTransitionHelper.prototype,
    "PlayTransitionFallback", null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 79, "传送过渡: 播放MP4")],
    TeleportTransitionHelper.prototype, "PlayTransitionMp4", null), __decorate([(0, Log_1.asyncWithLogDecorator)(
    "Teleport", 45, "传送过渡: 黑幕白字")], TeleportTransitionHelper, "PlayTransitionCenterText", null), __decorate([(0,
        Log_1.logDecorator)("Teleport", 79, "传送过渡: PlayEffect")], TeleportTransitionHelper, "PlayTransitionEffect",
    null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 79, "传送过渡: FadeInScreen")],
    TeleportTransitionHelper, "PlayTransitionFadeInScreen", null), __decorate([(0, Log_1.asyncWithLogDecorator)(
    "Teleport", 79, "传送过渡: 角色展示")], TeleportTransitionHelper, "PlayTransitionCharacterDisplay", null), __decorate([(
        0, Log_1.asyncWithLogDecorator)("Teleport", 71, "传送过渡: 自定义")], TeleportTransitionHelper,
    "PlayTransitionCustomLoading", null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 43,
    "传送过渡: 特殊自定义")], TeleportTransitionHelper, "PlayTransitionSpecialCustomLoading", null), __decorate([(0, Log_1
        .asyncWithLogDecorator)("Teleport", 87, "传送过渡: Spine")], TeleportTransitionHelper, "PlayTransitionSpecial",
    null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 74, "传送过渡: 播放剧情")], TeleportTransitionHelper,
    "PlayTransitionWithPlayFlow", null), exports.TeleportTransitionHelper = TeleportTransitionHelper;
//# sourceMappingURL=TeleportTransitionHelper.js.map

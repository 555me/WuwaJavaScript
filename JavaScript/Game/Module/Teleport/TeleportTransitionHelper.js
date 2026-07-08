"use strict";
var __decorate = this && this.__decorate || function (o, e, a, t)
{
    var r;
    l = arguments.length;
    i = l < 3 ? e : null === t ? t = Object.getOwnPropertyDescriptor(e, a) : t;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(o, e, a, t);
    else
        for (var n = o.length - 1; 0 <= n; n--)(r = o[n]) && (i = (l < 3 ? r(i) : 3 < l ? r(e, a, i) : r(e, a)) || i);
    return 3 < l && i && Object.defineProperty(e, a, i), i
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TeleportTransitionHelper = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
CameraUtility_1 = require("../../Camera/CameraUtility");
Global_1 = require("../../Global");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
LevelLoadingController_1 = require("../LevelLoading/LevelLoadingController");
PlotData_1 = require("../Plot/PlotData");
TeleportContextHolder_1 = require("./TeleportContextHolder");
class TeleportTransitionHelper extends TeleportContextHolder_1.TeleportContextHolder
{
    async PlayTeleportTransition()
    {
        var o = this.TeleportContext.TransitionConfig;
        if (o) await this.cuv(o);
        else
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 79, "传送: 播放过渡效果(协议) 开始执行");
            var e = this.TeleportContext.Option;
            switch (this.TeleportContext.ServerReason)
            {
                case Protocol_1.Aki.Protocol.v4s.Proto_Rouge:
                case Protocol_1.Aki.Protocol.v4s.Proto_AbyssTeleport:
                    break;
                case Protocol_1.Aki.Protocol.v4s.SL_:
                case Protocol_1.Aki.Protocol.v4s.Xvs:
                case Protocol_1.Aki.Protocol.v4s.Proto_TeleportVehicle:
                    await this.$lm();
                    break;
                case Protocol_1.Aki.Protocol.v4s.Proto_Transfer:
                    e && 0 !== e.p5n ? await this.$lm() : await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, 1);
                    break;
                case Protocol_1.Aki.Protocol.v4s.Proto_GravityFlip:
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 31, "传送:重力翻转传送开始");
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
                    e?.p5n === Protocol_1.Aki.Protocol.p5n.Proto_FadeInScreen ? await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, 3, "Proto_BtRollbackFailed") : await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6; this.KIo());
                    break;
                default:
                    e && 0 !== e.p5n ? await this.$lm() : await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, 1)
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 79, "传送: 播放过渡效果(协议) 执行完成")
        }
        return !0
    }
    async WaitTeleportTransition()
    {
        var o = this.TeleportContext.TransitionConfig;
        if (o) await this.duv(o);
        else
        {
            switch (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 79, "传送: 等待过渡效果(协议) 开始执行"); this.TeleportContext.ServerReason)
            {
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
                    CameraUtility_1.CameraUtility.ResetFocus(), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 31, "传送:重力翻转传送完成");
                    break;
                default:
                    await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(6)
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 79, "传送: 等待过渡效果(协议) 执行完成")
        }
        return !0
    }
    async $lm()
    {
        var o = this.TeleportContext.Option;
        if (o) switch (o.p5n)
        {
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
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 50, "TransitionType.Seamless开始"), await this.TeleportContext.TeleportSeamlessHelper?.SeamlessTeleportPreStart();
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
            case Protocol_1.Aki.Protocol.p5n.Proto_PlayFlow:
            {
                const e = this.TeleportContext.CgTeleportCompleted;
                await TeleportTransitionHelper.PlayTransitionWithPlayFlow(o.Rp0, () =>
                {
                    e?.SetResult(!0)
                });
                break
            }
            default:
                await this.PlayTransitionFallback()
        }
        else await this.PlayTransitionFallback()
    }
    async Wlm(o)
    {
        if (o) switch (o.p5n)
        {
            case Protocol_1.Aki.Protocol.p5n.Proto_PlayMp4:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡: 播放MP4"), await this.TeleportContext.CgTeleportCompleted?.Promise, await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(7);
                ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4 = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡完成: 播放MP4");
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_CenterText:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡: 黑幕白字"), await this.TeleportContext.CgTeleportCompleted?.Promise, await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(7);
                ModelManager_1.ModelManager.GameModeModel.UseShowCenterText = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡完成: 黑幕白字");
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_PlayEffect:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡完成: PlayEffect");
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_Seamless:
                await this.TeleportContext.TeleportSeamlessHelper?.SeamlessTeleportEnd();
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_FadeInScreen:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡: 纯黑幕"), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(7);
                ModelManager_1.ModelManager.GameModeModel.UseAsBlackScreen = !1;
                ModelManager_1.ModelManager.GameModeModel.BlackScreenColor = IAction_1.EFadeInScreenShowType.Black, Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡完成: 纯黑幕");
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_WithSpine:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 87, "等待传送过渡: 特殊过度效果"), await ControllerHolder_1.ControllerHolder.SpecialTransitionController.CloseSpecialTransitionLoading(), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 87, "等待传送过渡完成: 特殊过度效果");
                break;
            case Protocol_1.Aki.Protocol.p5n.Proto_PlayFlow:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 74, "等待传送过渡: 播放剧情"), await this.TeleportContext.CgTeleportCompleted?.Promise, await TeleportTransitionHelper.WaitPlayFlowFadeOut(o.Rp0), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 74, "等待传送过渡完成: 播放剧情");
                break;
            default:
                await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(6)
        }
        else await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(6)
    }
    async cuv(o)
    {
        switch (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 79, "传送: 播放过渡效果(配置) 开始执行", ["ConfigId";
this.TeleportContext.TransitionConfigId], ["Type", o.Type]), o.Type)
        {
            case IAction_1.ETeleportTransitionType.PlayMp4:
                await this.muv(o);
                break;
            case IAction_1.ETeleportTransitionType.CenterText:
                var e = o;
                await TeleportTransitionHelper.guv(e, !1);
                break;
            case IAction_1.ETeleportTransitionType.PlayEffect:
                e = o;
                TeleportTransitionHelper.fuv(e);
                break;
            case IAction_1.ETeleportTransitionType.Seamless:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 50, "TransitionType.Seamless开始"), await this.TeleportContext.TeleportSeamlessHelper?.SeamlessTeleportPreStart(), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 50, "TransitionType.Seamless完成");
                break;
            case IAction_1.ETeleportTransitionType.FadeInScreen:
                e = o;
                await TeleportTransitionHelper.Cuv(e);
                break;
            case IAction_1.ETeleportTransitionType.CharacterDisplay:
                e = o;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "传送过渡: CharacterDisplay", ["StyleId", e.StyleId]), await TeleportTransitionHelper.PlayTransitionCharacterDisplay(e.StyleId);
                break;
            case IAction_1.ETeleportTransitionType.CustomLoading:
                e = o;
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "传送过渡: CustomLoading", ["ConfigId", e.ConfigId]), await TeleportTransitionHelper.PlayTransitionCustomLoading(e.ConfigId);
                break;
            case IAction_1.ETeleportTransitionType.CustomScreen:
                e = o;
                await TeleportTransitionHelper.puv(e);
                break;
            case IAction_1.ETeleportTransitionType.SpecialCustomLoading:
                e = o;
                await TeleportTransitionHelper.vuv(e);
                break;
            case IAction_1.ETeleportTransitionType.PlayFlow:
            {
                e = o;
                const a = this.TeleportContext.CgTeleportCompleted;
                await TeleportTransitionHelper.yuv(e, () =>
                {
                    a?.SetResult(!0)
                });
                break
            }
            default:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "传送过渡: 未知类型, 走默认路径", ["Type", o.Type]), await this.PlayTransitionFallback()
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 79, "传送: 播放过渡效果(配置) 执行完成", ["ConfigId";
this.TeleportContext.TransitionConfigId], ["Type", o.Type])
    }
    async duv(o)
    {
        switch (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 79, "传送: 等待过渡效果(配置) 开始执行", ["ConfigId";
this.TeleportContext.TransitionConfigId], ["Type", o.Type]), o.Type)
        {
            case IAction_1.ETeleportTransitionType.PlayMp4:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡: 播放MP4"), await this.TeleportContext.CgTeleportCompleted?.Promise, await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(7);
                ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4 = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡完成: 播放MP4");
                break;
            case IAction_1.ETeleportTransitionType.CenterText:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡: 黑幕白字"), await this.TeleportContext.CgTeleportCompleted?.Promise, await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(7);
                ModelManager_1.ModelManager.GameModeModel.UseShowCenterText = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡完成: 黑幕白字");
                break;
            case IAction_1.ETeleportTransitionType.PlayEffect:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡完成: PlayEffect");
                break;
            case IAction_1.ETeleportTransitionType.Seamless:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 50, "等待传送过渡: Seamless"), await this.TeleportContext.TeleportSeamlessHelper?.SeamlessTeleportEnd(), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 50, "等待传送过渡完成: Seamless");
                break;
            case IAction_1.ETeleportTransitionType.FadeInScreen:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡: 纯黑幕"), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(7);
                ModelManager_1.ModelManager.GameModeModel.UseAsBlackScreen = !1;
                ModelManager_1.ModelManager.GameModeModel.BlackScreenColor = IAction_1.EFadeInScreenShowType.Black, Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "等待传送过渡完成: 纯黑幕");
                break;
            case IAction_1.ETeleportTransitionType.CustomScreen:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 87, "等待传送过渡: 特殊过渡效果"), await ControllerHolder_1.ControllerHolder.SpecialTransitionController.CloseSpecialTransitionLoading(), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 87, "等待传送过渡完成: 特殊过渡效果");
                break;
            case IAction_1.ETeleportTransitionType.CharacterDisplay:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "等待传送过渡: CharacterDisplay"), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(6), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "等待传送过渡完成: CharacterDisplay");
                break;
            case IAction_1.ETeleportTransitionType.CustomLoading:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "等待传送过渡: CustomLoading"), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(6), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "等待传送过渡完成: CustomLoading");
                break;
            case IAction_1.ETeleportTransitionType.SpecialCustomLoading:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 43, "等待传送过渡: SpecialCustomLoading"), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(6), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 43, "等待传送过渡完成: SpecialCustomLoading");
                break;
            case IAction_1.ETeleportTransitionType.PlayFlow:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 74, "等待传送过渡: 播放剧情"), await this.TeleportContext.CgTeleportCompleted?.Promise;
                var e = o;
                await TeleportTransitionHelper.Suv(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 74, "等待传送过渡完成: 播放剧情");
                break;
            default:
                Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "等待传送过渡: 未知类型, 走默认路径", ["Type", o.Type]), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(6)
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 79, "传送: 等待过渡效果(配置) 执行完成", ["ConfigId";
this.TeleportContext.TransitionConfigId], ["Type", o.Type])
    }
    async muv(e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "传送过渡: 播放MP4开始", ["Mp4Path", e.Mp4Path]);
        ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = !1, e.IsFadeInScreenAfterTeleport ? (ModelManager_1.ModelManager.GameModeModel.Mp4FadeOutScreenColor = "White" === e.BackgroundColor?.FadeOut ? IAction_1.EMovieBackgroundType.White : IAction_1.EMovieBackgroundType.Black, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, 3, "Teleport_PlayMp4_" + e.Mp4Path, 1, "White" === e.BackgroundColor?.FadeIn ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black, !1, !1, void 0, !0); ModelManager_1.ModelManager.GameModeModel.NeedOpenBlackScreenWhenTeleportDungeon = !0) : ModelManager_1.ModelManager.GameModeModel.NeedOpenBlackScreenWhenTeleportDungeon = !1;
        ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4 = !0, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(18, 5, void 0, e.Mp4Path, () =>
        {
            var o = Protocol_1.Aki.Protocol.D$_.create();
            o.x$_ = e.Mp4Path, Net_1.Net.Call(17997, o; o =>
            {
                o && o.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "传送过渡: 播放CG完成请求失败", ["ErrorCode", o.Cvs]);
                this.TeleportContext.CgTeleportCompleted?.SetResult(!0)
            })
        }; this.TeleportContext.ServerReason === Protocol_1.Aki.Protocol.v4s.Xvs), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "传送过渡: 播放MP4完成", ["Mp4Path", e.Mp4Path])
    }
    static async guv(o, e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "传送过渡: 黑幕白字开始"), e && (ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = e);
        ModelManager_1.ModelManager.GameModeModel.UseShowCenterText = !0;
        e = o.CenterTextFlow;
        ModelManager_1.ModelManager.PlotModel.PlayFlow = new PlotData_1.PlotFlow(e.FlowListName, e.FlowId, e.StateId), await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(7, 0), ModelManager_1.ModelManager.PlotModel.ShowCenterTextForTeleport(), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "传送过渡: 黑幕白字完成")
    }
    static fuv(o)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "传送过渡: PlayEffect开始", ["EffectDaPath", o.EffectDaPath]), "" !== o.EffectDaPath && ModelManager_1.ModelManager.ScreenEffectModel?.PlayScreenEffect(o.EffectDaPath, "Teleport"), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "传送过渡: PlayEffect完成")
    }
    static async Cuv(o)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "传送过渡: FadeInScreen开始", ["ScreenType", o.ScreenType]);
        ModelManager_1.ModelManager.GameModeModel.UseAsBlackScreen = !0;
        ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = !1;
        o.ScreenType === IAction_1.EFadeInScreenShowType.White ? ModelManager_1.ModelManager.GameModeModel.BlackScreenColor = IAction_1.EFadeInScreenShowType.White : ModelManager_1.ModelManager.GameModeModel.BlackScreenColor = IAction_1.EFadeInScreenShowType.Black, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(7, 3, "Teleport_FadeInScreen", 1, ModelManager_1.ModelManager.GameModeModel.BlackScreenColor, !1, !1, void 0, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "传送过渡: FadeInScreen完成")
    }
    static async puv(o)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 87, "传送过渡: CustomScreen开始");
        ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = !1;
        try
        {
            await ControllerHolder_1.ControllerHolder.SpecialTransitionController.OpenSpecialTransitionLoadingByConfig(o)
        }
        catch (o)
        {
            o instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("TeleportMisc", 87, "传送过渡: CustomScreen执行异常", o, ["Error", o.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("TeleportMisc", 87, "传送过渡: CustomScreen执行异常", ["Error", o])
        }
        Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 87, "传送过渡: CustomScreen完成")
    }
    static async vuv(o)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 43, "传送过渡: SpecialCustomLoading开始"), ModelManager_1.ModelManager.LoadingModel?.SetSpecialCustomLoadingInfoByConfig(o), await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 43, "传送过渡: SpecialCustomLoading完成")
    }
    static async yuv(o, e)
    {
        var a, t;
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 74, "传送过渡: 播放剧情开始"), o.Flow ? ((a = o.FadeInEffect?.FadeInEffect) && "FadeInTime" in a && void 0 !== a.FadeInTime && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 74, "传送过渡: 播放剧情淡入黑幕", ["FadeInTime", a.FadeInTime]); t = a.FadeColor === IAction_1.EFadeInScreenShowType.White ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(7, 3, "Teleport_PlayFlow_FadeIn", a.FadeInTime, t)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 74, "传送过渡: 启动剧情Flow", ["FlowListName", o.Flow.FlowListName]), ControllerHolder_1.ControllerHolder.FlowController.StartFlowForTeleportTransition(o.Flow.FlowListName, o.Flow.FlowId, o.Flow.StateId, e), a && "FadeOutTime" in a && void 0 !== a.FadeOutTime && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 74, "传送过渡: 播放剧情淡出黑幕", ["FadeOutTime", a.FadeOutTime]), LevelLoadingController_1.LevelLoadingController.CloseLoading(7, "Teleport_PlayFlow_FadeIn", void 0, a.FadeOutTime)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 74, "传送过渡: 播放剧情完成")) : (Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 74, "传送过渡: 播放剧情Flow不合法"), e())
    }
    static async Suv(o)
    {
        var e;
        o = o.FadeOutEffect?.FadeOutEffect;
        o && "FadeInTime" in o && void 0 !== o.FadeInTime && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 74, "传送过渡: 剧情结束淡出开始", ["FadeInTime", o.FadeInTime]); e = o.FadeColor === IAction_1.EFadeInScreenShowType.White ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(7, 3, "Teleport_PlayFlow_FadeOut", o.FadeInTime, e), void 0 !== o.FadeOutTime && LevelLoadingController_1.LevelLoadingController.CloseLoading(7, "Teleport_PlayFlow_FadeOut", void 0, o.FadeOutTime), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Teleport", 74, "传送过渡: 剧情结束淡出完成")
    }
    async PlayTransitionFallback()
    {
        var o = this.KIo();
        this.TeleportContext.DisableAutoFade && 3 === o || await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, o)
    }
    async PlayTransitionMp4(e)
    {
        ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = !1, e.WNc ? (ModelManager_1.ModelManager.GameModeModel.Mp4FadeOutScreenColor = e.QNc?.$Nc === Protocol_1.Aki.Protocol.QNc.Proto_Mp4BackgroundColorWhite ? IAction_1.EMovieBackgroundType.White : IAction_1.EMovieBackgroundType.Black, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, 3, "Teleport_PlayMp4_" + e.y5n, 1, e.QNc?.HNc === Protocol_1.Aki.Protocol.QNc.Proto_Mp4BackgroundColorWhite ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black, !1, !1, void 0, !0); ModelManager_1.ModelManager.GameModeModel.NeedOpenBlackScreenWhenTeleportDungeon = !0) : ModelManager_1.ModelManager.GameModeModel.NeedOpenBlackScreenWhenTeleportDungeon = !1;
        ModelManager_1.ModelManager.GameModeModel.PlayTravelMp4 = !0, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(18, 5, void 0, e.y5n, () =>
        {
            var o = Protocol_1.Aki.Protocol.D$_.create();
            o.x$_ = e.y5n, Net_1.Net.Call(17997, o; o =>
            {
                o && o.Cvs === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckInfo() && Log_1.Log.Info("Teleport", 45, "播放CG完成请求失败", ["ErrorCode", o.Cvs]);
                this.TeleportContext.CgTeleportCompleted?.SetResult(!0)
            })
        }; this.TeleportContext.ServerReason === Protocol_1.Aki.Protocol.v4s.Xvs)
    }
    static async PlayTransitionCenterText(o, e)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "TransitionType.CenterText开始"), e && (ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = e);
        ModelManager_1.ModelManager.GameModeModel.UseShowCenterText = !0, o ? ModelManager_1.ModelManager.PlotModel.PlayFlow = new PlotData_1.PlotFlow(o.v5n, o.M5n, o.S5n) : Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 45, "TransitionFlow为空"), await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(7, 0), ModelManager_1.ModelManager.PlotModel.ShowCenterTextForTeleport()
    }
    static PlayTransitionEffect(o)
    {
        "" !== o.y5n && ModelManager_1.ModelManager.ScreenEffectModel?.PlayScreenEffectForce(o.y5n, "Teleport")
    }
    static async PlayTransitionFadeInScreen(o)
    {
        ModelManager_1.ModelManager.GameModeModel.UseAsBlackScreen = !0;
        ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = !1;
        ModelManager_1.ModelManager.GameModeModel.BlackScreenColor = 0 === o ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(7, 3, "Teleport_FadeInScreen", 1, ModelManager_1.ModelManager.GameModeModel.BlackScreenColor, !1, !1, void 0, !0)
    }
    static async PlayTransitionCharacterDisplay(o)
    {
        ModelManager_1.ModelManager.LoadingModel?.SetRoleLoadingConfig(o), await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, 1)
    }
    static async PlayTransitionCustomLoading(o)
    {
        ModelManager_1.ModelManager.LoadingModel?.SetSpecifiedLoadingConfigId(o), await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, 1)
    }
    static async PlayTransitionSpecialCustomLoading(o)
    {
        ModelManager_1.ModelManager.LoadingModel?.SetSpecialCustomLoadingInfo(o), await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(6, 1)
    }
    static async PlayTransitionSpecial(o, e, a)
    {
        if (o)
        {
            ControllerHolder_1.ControllerHolder.BlackScreenFadeController.NeedGuarantee = !1;
            try
            {
                await ControllerHolder_1.ControllerHolder.SpecialTransitionController.OpenSpecialTransitionLoadingByTeleportPb(o, void 0, a)
            }
            catch (o)
            {
                o instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("TeleportMisc", 87, "TeleportWithSpecialTransition执行异常", o, ["error", o.message], ["tag", e]) : Log_1.Log.CheckError() && Log_1.Log.Error("TeleportMisc", 87, "TeleportWithSpecialTransition执行异常", ["error", o], ["tag", e])
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("TeleportMisc", 87, "TransitionWithSpineLoadingPb为空", ["tag", e])
    }
    static ParseTeleportTransitionOptionToPb(o)
    {
        var e;
        a = Protocol_1.Aki.Protocol.t4s.create();
        switch (o?.Type)
        {
            case IAction_1.ETeleportTransitionType.PlayMp4:
                a.p5n = Protocol_1.Aki.Protocol.p5n.Proto_PlayMp4, a.q$_.y5n = o.Mp4Path;
                break;
            case IAction_1.ETeleportTransitionType.PlayEffect:
                a.p5n = Protocol_1.Aki.Protocol.p5n.Proto_PlayEffect, a.q$_.y5n = o.EffectDaPath;
                break;
            case IAction_1.ETeleportTransitionType.CenterText:
                a.p5n = Protocol_1.Aki.Protocol.p5n.Proto_CenterText;
                a.E5n = Protocol_1.Aki.Protocol.M4s.create();
                a.E5n.M5n = o.CenterTextFlow.FlowId;
                a.E5n.v5n = o.CenterTextFlow.FlowListName;
                a.E5n.S5n = o.CenterTextFlow.StateId;
                break;
            case IAction_1.ETeleportTransitionType.Seamless:
                if (a.p5n = Protocol_1.Aki.Protocol.p5n.Proto_Seamless, a.R$s = Protocol_1.Aki.Protocol.w$s.create(), a.R$s.ra1 = !!o.IsTeleportInPlace, a.R$s.oa1 = o.TransitionWeatherDaPath, a.R$s.D$s = o.EffectDaPath, a.R$s.A$s = o.LeastTime, a.R$s.U$s = o.EffectExpandTime, a.R$s.P$s = o.EffectCollapseTime, a.R$s.ra1 = !!o.IsTeleportInPlace, a.R$s.cta = !!o.FloorSettings, o.FloorSettings && ((e = Protocol_1.Aki.Protocol.Eta.create()).Cta = o.FloorSettings.MaterialPath; e.mta = o.FloorSettings.MeshPath; e.gta = o.FloorSettings.Scale.X ?? 1; e.fta = o.FloorSettings.Scale.Y ?? 1; e.vta = o.FloorSettings.ShowTime; e.pta = o.FloorSettings.DisappearTime, a.R$s.dta = e), o.KeepMovementStates?.length)
                {
                    var t = [];
                    for (const r of o.KeepMovementStates) "Kite" === r && t.push(Protocol_1.Aki.Protocol.xG1.Proto_Kite);
                    a.R$s.PG1 = t
                }
                break;
            case IAction_1.ETeleportTransitionType.FadeInScreen:
                a.p5n = Protocol_1.Aki.Protocol.p5n.Proto_FadeInScreen;
                a.EIl = o.ScreenType === IAction_1.EFadeInScreenShowType.Black ? 1 : 0;
                break;
            case IAction_1.ETeleportTransitionType.CustomScreen:
                this.sOd(a, o);
                break;
            case IAction_1.ETeleportTransitionType.SpecialCustomLoading:
                this.fpm(a, o);
                break;
            default:
                a.p5n = Protocol_1.Aki.Protocol.p5n.Proto_Empty
        }
        return a
    }
    static sOd(o, e)
    {
        o.p5n = Protocol_1.Aki.Protocol.p5n.Proto_WithSpine;
        o.Lxd = Protocol_1.Aki.Protocol.Lxd.create();
        o.Lxd.Pxd = Protocol_1.Aki.Protocol.Pxd.create();
        e.ScreenType.Type === IAction_1.ECustomScreenType.Spine ? (o.Lxd.Pxd.xxd = Protocol_1.Aki.Protocol.xxd.create()).kxd = e.ScreenType.SpineId : e.ScreenType.Type === IAction_1.ECustomScreenType.BackgroundImage && ((o.Lxd.Pxd.Bxd = Protocol_1.Aki.Protocol.Bxd.create()).Oxd = e.ScreenType.BackgroundImagePath), e.FadeInEffect && (o.Lxd.Axd = Protocol_1.Aki.Protocol.Axd.create()), e.FadeOutEffect && (o.Lxd.Dxd = Protocol_1.Aki.Protocol.Dxd.create()), e.KeepTime && (o.Lxd.Zps = e.KeepTime), e.CustomShowUi && (o.Lxd.Uxd = Protocol_1.Aki.Protocol.Uxd.create()), e.StartAkEvent && (o.Lxd.DWf = e.StartAkEvent)
    }
    static fpm(o, e)
    {
        o.p5n = Protocol_1.Aki.Protocol.p5n.Proto_WithSpecialCustomLoading;
        o.Qum = Protocol_1.Aki.Protocol.Qum.create(), e.LoadingType && (o.Qum.Kum = Protocol_1.Aki.Protocol.Kum.create(); o.Qum.Kum.Xum = e.LoadingType.LoadingId)
    }
    static async PlayTransitionWithPlayFlow(o, e)
    {
        var a, t;
        o && o.Lp0 ? (void 0 !== (a = o.Axd?.jxd)?.$xd && (t = 0 === a.Hxd ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(7, 3, "Teleport_PlayFlow_FadeIn", a.$xd, t)), ControllerHolder_1.ControllerHolder.FlowController.StartFlowForTeleportTransition(o.Lp0.v5n, o.Lp0.M5n, o.Lp0.S5n, e), void 0 !== (t = a?.Wxd) && LevelLoadingController_1.LevelLoadingController.CloseLoading(7, "Teleport_PlayFlow_FadeIn", void 0, t)) : (Log_1.Log.CheckError() && Log_1.Log.Error("TeleportMisc", 74, "传送过渡播放剧情: Proto_PlayFlowPb不合法"), e())
    }
    static async WaitPlayFlowFadeOut(o)
    {
        var e;
        o = o?.Dxd?.Qxd;
        void 0 !== o?.$xd && (e = 0 === o.Hxd ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black, await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(7, 3, "Teleport_PlayFlow_FadeOut", o.$xd, e), void 0 !== o.Wxd) && LevelLoadingController_1.LevelLoadingController.CloseLoading(7, "Teleport_PlayFlow_FadeOut", void 0, o.Wxd)
    }
    KIo()
    {
        var o, e;
        return ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || Global_1.Global.BaseCharacter?.IsValid() && (o = Global_1.Global.BaseCharacter.CharacterActorComponent; o = UE.VectorDouble.Dist(o.ActorLocation; this.TeleportContext.TargetPosition); e = CommonParamById_1.configCommonParamById.GetIntConfig("TeleportRatingRange"), Log_1.Log.CheckInfo() && Log_1.Log.Info("TeleportMisc", 79, "QueryDefaultTeleportMode", ["threshold", e]), o < e) ? 3 : 2
    }
}
__decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 79, "传送过渡: 默认")], TeleportTransitionHelper.prototype, "PlayTransitionFallback", null), __decorate([(0, Log_1.asyncWithLogDecorator)("Teleport", 79, "传送过渡: 播放MP4")], TeleportTransitionHelper.prototype, "PlayTransitionMp4", null), __decorate([(0, Log_1.asyncWithLogDecorator)("TeleportMisc", 45, "传送过渡: 黑幕白字")], TeleportTransitionHelper, "PlayTransitionCenterText", null), __decorate([(0, Log_1.logDecorator)("TeleportMisc", 100, "传送过渡: PlayEffect")], TeleportTransitionHelper, "PlayTransitionEffect", null), __decorate([(0, Log_1.asyncWithLogDecorator)("TeleportMisc", 79, "传送过渡: FadeInScreen")], TeleportTransitionHelper, "PlayTransitionFadeInScreen", null), __decorate([(0, Log_1.asyncWithLogDecorator)("TeleportMisc", 79, "传送过渡: 角色展示")], TeleportTransitionHelper, "PlayTransitionCharacterDisplay", null), __decorate([(0, Log_1.asyncWithLogDecorator)("TeleportMisc", 71, "传送过渡: 自定义")], TeleportTransitionHelper, "PlayTransitionCustomLoading", null), __decorate([(0, Log_1.asyncWithLogDecorator)("TeleportMisc", 43, "传送过渡: 特殊自定义")], TeleportTransitionHelper, "PlayTransitionSpecialCustomLoading", null), __decorate([(0, Log_1.asyncWithLogDecorator)("TeleportMisc", 87, "传送过渡: Spine")], TeleportTransitionHelper, "PlayTransitionSpecial", null), __decorate([(0, Log_1.asyncWithLogDecorator)("TeleportMisc", 74, "传送过渡: 播放剧情")], TeleportTransitionHelper, "PlayTransitionWithPlayFlow", null);
exports.TeleportTransitionHelper = TeleportTransitionHelper;
//# sourceMappingURL=TeleportTransitionHelper.js.map

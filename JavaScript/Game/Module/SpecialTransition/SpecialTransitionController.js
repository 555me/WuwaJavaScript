"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialTransitionController = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
IAction_1 = require("../../../UniverseEditor/Interface/IAction");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
EARLY_OPEN_FADE_OUT_TIME_FLAG = .6;
EARLY_OPEN_FADE_OUT_TIME_TOLERANCE = 1e-4;
class SpecialTransitionController extends ControllerBase_1.ControllerBase
{
    static IsTeleportPbLoadingMode(e)
    {
        return !!e?.Pxd?.vT0
    }
    static HasScreenEffectFadeIn(e)
    {
        return !!e?.Axd?.uT0
    }
    static ShouldOpenSpecialTransitionEarly(e)
    {
        e = e?.Axd?.jxd?.Wxd;
        return void 0 !== e && Math.abs(e - EARLY_OPEN_FADE_OUT_TIME_FLAG) < EARLY_OPEN_FADE_OUT_TIME_TOLERANCE
    }
    static async OpenSpecialTransitionLoadingByFadeScreen(a, o, t)
    {
        if (ModelManager_1.ModelManager.SpecialTransitionModel.GetSpecialTransitionParams()) Log_1.Log.CheckError() && Log_1.Log.Error("Loading", 87, "OpenSpecialTransitionLoadingByFadeScreen打开失败，params已存在");
        else
        {
            let e = void 0;
            var n = a.FadeInEffect?.FadeInEffect;
            n?.Type === IAction_1.EFadeBackgroundFadeInEffectType.Black ? e = {
                FadeColor: n.FadeColor,
                FadeInTime: n.FadeInTime,
                FadeOutTime: n.FadeOutTime
            } : n?.Type === IAction_1.EFadeBackgroundFadeInEffectType.ScreenEffect && (e = {
                ScreenEffect: n.ScreenEffect
            });
            let i = void 0;
            n = a.FadeOutEffect?.FadeOutEffect;
            n = (n?.Type === IAction_1.EFadeBackgroundFadeOutEffectType.Black ? i = {
                FadeColor: n.FadeColor,
                FadeInTime: n.FadeInTime,
                FadeOutTime: n.FadeOutTime
            } : n?.Type === IAction_1.EFadeBackgroundFadeOutEffectType.ScreenEffect && (i = {
                ScreenEffect: n.ScreenEffect
            }),
            {
                ViewParams:
                {
                    SpineId: a.Type === IAction_1.EFadeBackgroundType.Spine ? a.SpineId : void 0,
                    BgPath: a.Type === IAction_1.EFadeBackgroundType.BackgroundImage ? a.BackgroundImage : void 0
                },
                FlowParams:
                {
                    FadeInEffect: e,
                    FadeOutEffect: i,
                    KeepTime: o
                }
            });
            await this.OpenSpecialTransitionLoading(n, !0), t && t()
        }
    }
    static async OpenSpecialTransitionLoadingByTeleportPb(e, i, a, o)
    {
        ModelManager_1.ModelManager.SpecialTransitionModel.GetSpecialTransitionParams() ? Log_1.Log.CheckError() && Log_1.Log.Error("Loading", 87, "OpenSpecialTransitionLoadingByTeleportPb打开失败，params已存在") : (e = this.Grv(e), await this.OpenSpecialTransitionLoading(e, !1, a, o), i && i())
    }
    static async OpenSpecialTransitionLoadingByConfig(e, i)
    {
        ModelManager_1.ModelManager.SpecialTransitionModel.GetSpecialTransitionParams() ? Log_1.Log.CheckError() && Log_1.Log.Error("Loading", 87, "OpenSpecialTransitionLoadingByConfig打开失败，params已存在") : (e = this.uuv(e), await this.OpenSpecialTransitionLoading(e, !1), i && i())
    }
    static async OpenSpecialTransitionLoading(e, i, a, o)
    {
        if (ModelManager_1.ModelManager.SpecialTransitionModel.SetSpecialTransitionParams(e))
            if (void 0 !== e.LoadingType) this.YD0(e, i);
            else
            {
                var t = e.FlowParams.FadeInEffect;
                n = (this.zD0(t), t?.FadeOutTime);
                const r = new CustomPromise_1.CustomPromise;
                ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(20, 6, void 0, () =>
                {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87, "SpecialTransition:打开SpecialTransitionView(完成)");
                    r.SetResult()
                }, e);
                t = this.JD0(t, n);
                this.rOd(e), i && this.CloseSpecialTransitionLoading(), await r.Promise, o && o(), a && t && await t.Promise
            }
    }
    static async YD0(e, i)
    {
        ModelManager_1.ModelManager.LoadingModel.SetCustomLoadingViewType(e.LoadingType);
        e = e.FlowParams.FadeInEffect;
        this.zD0(e), i && this.CloseSpecialTransitionLoading(), await ModelManager_1.ModelManager.GameModeModel.OpenLoadingEnd?.Promise;
        this.JD0(e, e?.FadeOutTime)
    }
    static zD0(e)
    {
        var i;
        e && ((i = e.ScreenEffect) ? (ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(i, "Teleport"), Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 74, "SpecialTransition:进入效果：屏幕特效淡入(开始)")) : (i = e.FadeInTime; e = e.FadeColor, void 0 !== i && void 0 !== e && ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3, "SpecialTransition", () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87, "SpecialTransition:进入效果：黑幕淡入(完成)")
        }, i, e)))
    }
    static JD0(e, i)
    {
        if (e && !e.ScreenEffect && void 0 !== i)
        {
            const a = new CustomPromise_1.CustomPromise;
            return ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0, "SpecialTransition", () =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87, "SpecialTransition:进入效果：黑幕淡出(完成)");
                a.SetResult()
            }, i), a
        }
    }
    static rOd(e)
    {
        void 0 !== e.FlowParams.KeepTime && (ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(21, 6, void 0, () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87, "SpecialTransitionView 等待显示完成")
        }, e), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(21))
    }
    static async CloseSpecialTransitionLoading()
    {
        var e = ModelManager_1.ModelManager.SpecialTransitionModel.GetSpecialTransitionParams();
        e ? void 0 !== e.LoadingType ? await this.ZD0(e) : (e = e.FlowParams.FadeOutEffect; this.ex0(e), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(20, void 0, () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87, "SpecialTransition:关闭SpecialTransitionView(完成)")
        }), await this.tx0(e), ModelManager_1.ModelManager.SpecialTransitionModel.ClearSpecialTransitionParams()) : Log_1.Log.CheckError() && Log_1.Log.Error("Loading", 87, "SpecialTransition:关闭失败，params为空")
    }
    static async ZD0(e)
    {
        e = e.FlowParams.FadeOutEffect;
        await this.ex0(e), await this.tx0(e), ModelManager_1.ModelManager.LoadingModel.SetCustomLoadingViewType(void 0), ModelManager_1.ModelManager.SpecialTransitionModel.ClearSpecialTransitionParams()
    }
    static async ex0(e)
    {
        var i, a;
        e && ((i = e.ScreenEffect) ? (a = new CustomPromise_1.CustomPromise, ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(i, "Teleport", a), Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 74, "SpecialTransition:退出效果：屏幕特效淡入(开始)"), await a.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 74, "SpecialTransition:退出效果：屏幕特效淡入(完成)")) : (i = e.FadeInTime; a = e.FadeColor, void 0 !== i && void 0 !== a && ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3, "SpecialTransition", () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87, "SpecialTransition:退出效果：黑幕淡入(完成)")
        }, i, a)))
    }
    static async tx0(e)
    {
        e && !e.ScreenEffect && void 0 !== (e = e.FadeOutTime) && (await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitCloseLoading(0, "SpecialTransition", e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Loading", 87, "SpecialTransition:退出效果：黑幕淡出(完成)")
    }
    static async PlayFadeInEffectBeforeLeavingLevel(e)
    {
        var i;
        e = this.Grv(e).FlowParams.FadeInEffect;
        e?.ScreenEffect && (e = e.ScreenEffect; i = new CustomPromise_1.CustomPromise, ModelManager_1.ModelManager.ScreenEffectModel.PlayScreenEffect(e, "Teleport", i), await i.Promise, (i = ModelManager_1.ModelManager.ScreenEffectModel.PathToHandleMap.get(e)?.EffectData) && i.Start ? await TimerSystem_1.TimerSystem.Wait(1e3 * i.Start) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Loading", 74, "SpecialTransition:无法等待特效Start"))
    }
    static CloseFadeInEffectAfterOpeningLoading(e)
    {
        var e = this.Grv(e).FlowParams.FadeInEffect;
        e?.ScreenEffect && (e = e.ScreenEffect, ModelManager_1.ModelManager.ScreenEffectModel.EndScreenEffectByPath(e))
    }
    static Grv(e)
    {
        let i = void 0;
        var a = e.Axd?.jxd;
        o = e.Axd?.uT0;
        a ? i = {
            FadeColor: 0 === a.Hxd ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black,
            FadeInTime: a.$xd,
            FadeOutTime: a.Wxd
        } : o && (i = {
            ScreenEffect: o.cT0
        });
        let t = void 0;
        a = e.Dxd?.Qxd;
        o = e.Dxd?.dT0;
        a ? t = {
            FadeColor: 0 === a.Hxd ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black,
            FadeInTime: a.$xd,
            FadeOutTime: a.Wxd
        } : o && (t = {
            ScreenEffect: o.cT0
        });
        let n = void 0;
        a = e.Uxd, a && (n = {}, (o = a.qxd) && (n.TextSetting = {
            IsShowTextInfo: o.Fxd,
            TidTextContent: o.Nxd,
            EdTidTextContent: o.Vxd
        }); n.IsHideCircle = a.Gxd);
        o = e.Pxd?.vT0;
        let r = void 0;
        return o && o.yT0 && (r = IAction_1.ECustomScreenLoading.Cyberpunk),
        {
            ViewParams:
            {
                SpineId: e.Pxd?.xxd?.kxd,
                BgPath: e.Pxd?.Bxd?.Oxd,
                CustomShowUi: n,
                AkEvent: e.DWf
            },
            FlowParams:
            {
                FadeInEffect: i,
                FadeOutEffect: t,
                KeepTime: e.Zps
            },
            LoadingType: r
        }
    }
    static uuv(e)
    {
        let i = void 0;
        var a = e.FadeInEffect?.FadeInEffect;
        a && (a.Type === IAction_1.EFadeBackgroundFadeInEffectType.Black ? i = {
            FadeColor: a.FadeColor,
            FadeInTime: a.FadeInTime,
            FadeOutTime: a.FadeOutTime
        } : a.Type === IAction_1.EFadeBackgroundFadeInEffectType.ScreenEffect && (i = {
            ScreenEffect: a.ScreenEffect
        }));
        let o = void 0;
        a = e.FadeOutEffect?.FadeOutEffect;
        a && (a.Type === IAction_1.EFadeBackgroundFadeOutEffectType.Black ? o = {
            FadeColor: a.FadeColor,
            FadeInTime: a.FadeInTime,
            FadeOutTime: a.FadeOutTime
        } : a.Type === IAction_1.EFadeBackgroundFadeOutEffectType.ScreenEffect && (o = {
            ScreenEffect: a.ScreenEffect
        }));
        let t = void 0;
        n = void 0;
        r = void 0;
        var s = e.ScreenType;
        switch (s.Type)
        {
            case IAction_1.ECustomScreenType.Spine:
                t = s.SpineId;
                break;
            case IAction_1.ECustomScreenType.BackgroundImage:
                n = s.BackgroundImagePath;
                break;
            case IAction_1.ECustomScreenType.Loading:
                s.LoadingType && (r = s.LoadingType.Type)
        }
        return {
            ViewParams:
            {
                SpineId: t,
                BgPath: n,
                CustomShowUi: e.CustomShowUi,
                AkEvent: e.StartAkEvent
            },
            FlowParams:
            {
                FadeInEffect: i,
                FadeOutEffect: o,
                KeepTime: e.KeepTime
            },
            LoadingType: r
        }
    }
}
exports.SpecialTransitionController = SpecialTransitionController;
//# sourceMappingURL=SpecialTransitionController.js.map

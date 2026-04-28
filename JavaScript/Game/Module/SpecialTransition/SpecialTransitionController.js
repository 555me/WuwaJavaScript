"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialTransitionController = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager");
class SpecialTransitionController extends ControllerBase_1.ControllerBase {
    static async OpenSpecialTransitionLoadingByFadeScreen(i, a, n) {
        if (ModelManager_1.ModelManager.SpecialTransitionModel.GetSpecialTransitionParams()) Log_1.Log.CheckError() && Log_1.Log.Error("Loading", 87, "OpenSpecialTransitionLoadingByFadeScreen打开失败，params已存在");
        else {
            let e = void 0;
            var r = i.FadeInEffect?.FadeInEffect;
            r && (e = {
                FadeColor: r.FadeColor,
                FadeInTime: r.FadeInTime,
                FadeOutTime: r.FadeOutTime
            });
            let o = void 0;
            r = i.FadeOutEffect?.FadeOutEffect, r = (r && (o = {
                FadeColor: r.FadeColor,
                FadeInTime: r.FadeInTime,
                FadeOutTime: r.FadeOutTime
            }), {
                ViewParams: {
                    SpineId: i.Type === IAction_1.EFadeBackgroundType.Spine ? i.SpineId : void 0,
                    BgPath: i.Type === IAction_1.EFadeBackgroundType.BackgroundImage ? i.BackgroundImage : void 0
                },
                FlowParams: {
                    FadeInEffect: e,
                    FadeOutEffect: o,
                    KeepTime: a
                }
            });
            await this.OpenSpecialTransitionLoading(r, !0), n && n()
        }
    }
    static async OpenSpecialTransitionLoadingByTeleportPb(a, n) {
        if (ModelManager_1.ModelManager.SpecialTransitionModel.GetSpecialTransitionParams()) Log_1.Log.CheckError() && Log_1.Log.Error("Loading", 87, "OpenSpecialTransitionLoadingByTeleportPb打开失败，params已存在");
        else {
            let e = void 0;
            var r = a.Axd?.jxd;
            r && (e = {
                FadeColor: 0 === r.Hxd ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black,
                FadeInTime: r.$xd,
                FadeOutTime: r.Wxd
            });
            let o = void 0;
            r = a.Dxd?.Qxd;
            r && (o = {
                FadeColor: 0 === r.Hxd ? IAction_1.EFadeInScreenShowType.White : IAction_1.EFadeInScreenShowType.Black,
                FadeInTime: r.$xd,
                FadeOutTime: r.Wxd
            });
            let i = void 0;
            var r = a.Uxd,
                t = (r && (i = {}, (t = r.qxd) && (i.TextSetting = {
                    IsShowTextInfo: t.Fxd,
                    TidTextContent: t.Nxd,
                    EdTidTextContent: t.Vxd
                }), i.IsHideCircle = r.Gxd), {
                    ViewParams: {
                        SpineId: a.Pxd?.xxd?.kxd,
                        BgPath: a.Pxd?.Bxd?.Oxd,
                        CustomShowUi: i,
                        AkEvent: a.DWf
                    },
                    FlowParams: {
                        FadeInEffect: e,
                        FadeOutEffect: o,
                        KeepTime: a.Zps
                    }
                });
            await this.OpenSpecialTransitionLoading(t, !1), n && n()
        }
    }
    static async OpenSpecialTransitionLoading(e, o) {
        if (ModelManager_1.ModelManager.SpecialTransitionModel.SetSpecialTransitionParams(e)) {
            var i = e.FlowParams.FadeInEffect,
                a = i?.FadeInTime,
                n = i?.FadeColor,
                a = (void 0 !== a && void 0 !== n && ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3, "SpecialTransition", () => {
                    Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87, "SpecialTransition:进入效果：黑幕淡入(完成)")
                }, a, n), i?.FadeOutTime);
            const r = new CustomPromise_1.CustomPromise;
            ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(20, 6, void 0, () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87, "SpecialTransition:打开SpecialTransitionView(完成)"), r.SetResult()
            }, e), void 0 !== a && ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(0, "SpecialTransition", () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87, "SpecialTransition:进入效果：黑幕淡出(完成)")
            }, a), this.rOd(e), o && this.CloseSpecialTransitionLoading(), await r.Promise
        }
    }
    static rOd(e) {
        void 0 !== e.FlowParams.KeepTime && (ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(21, 6, void 0, () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87, "SpecialTransitionView 等待显示完成")
        }, e), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(21))
    }
    static async CloseSpecialTransitionLoading() {
        var e, o, i = ModelManager_1.ModelManager.SpecialTransitionModel.GetSpecialTransitionParams();
        i ? (o = (i = i.FlowParams.FadeOutEffect)?.FadeInTime, e = i?.FadeColor, void 0 !== o && void 0 !== e && ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(0, 3, "SpecialTransition", () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87, "SpecialTransition:退出效果：黑幕淡入(完成)")
        }, o, e), ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(20, void 0, () => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Loading", 87, "SpecialTransition:关闭SpecialTransitionView(完成)")
        }), void 0 !== (o = i?.FadeOutTime) && (await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitCloseLoading(0, "SpecialTransition", o), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Loading", 87, "SpecialTransition:退出效果：黑幕淡出(完成)"), ModelManager_1.ModelManager.SpecialTransitionModel.ClearSpecialTransitionParams()) : Log_1.Log.CheckError() && Log_1.Log.Error("Loading", 87, "SpecialTransition:关闭失败，params为空")
    }
}
exports.SpecialTransitionController = SpecialTransitionController;
//# sourceMappingURL=SpecialTransitionController.js.map
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MovieModeUiView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    PhotographController_1 = require("../Photograph/PhotographController");
class MovieModeUiView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.n6m = void 0, this.s6m = void 0, this.a6m = void 0, this.LDe = -1, this.Phf = 0, this.Ahf = !1, this.c6m = !0, this.TDe = void 0, this.Hxf = !1, this.aRo = () => {
            ControllerHolder_1.ControllerHolder.MovieModeController.ResetMovieModeHideUi(!1)
        }, this.Rmf = e => {
            this.wmf(e)
        }, this.DSi = () => {
            var e = {
                BlendTime: CommonParamById_1.configCommonParamById.GetIntConfig("ExitMovieModeTimeThreshold") ?? 1
            };
            ControllerHolder_1.ControllerHolder.MovieModeController.ExitMovieMode(e)
        }, this.NI1 = () => {
            PhotographController_1.PhotographController.ScreenShot({
                ScreenShot: !0,
                PrepareFullScreenShot: !1,
                IsHiddenBattleView: !0,
                HandBookPhotoData: void 0,
                GachaData: void 0,
                FragmentMemory: void 0,
                RoleSkinData: void 0
            })
        }, this.OnTick = e => {
            this.Dhf(e)
        }, this.rAt = (e, t) => {
            e ? (this.t91(), this.Hxf = !0, ControllerHolder_1.ControllerHolder.MovieModeController.ResetMovieModeHideUi(!1)) : this.Hxf && (this.ActivateTimer(), this.Hxf = !1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UISprite],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.Ore(), this.Uhf(), this.b6m(), this.L6m(), this.xhf(), this.Bhf(), this.v0t()
    }
    Uhf() {
        var e = this.OpenParam;
        this.Phf = e.DelayDuration ?? 0, this.Phf *= CommonDefine_1.MILLIONSECOND_PER_SECOND, this.Ahf = 0 === this.Phf
    }
    b6m() {
        this.a6m = this.GetButton(0), this.a6m?.OnClickCallBack.Bind(this.aRo)
    }
    wmf(e) {
        this.c6m !== e && (this.c6m = e, this.y6m())
    }
    L6m() {
        this.n6m = this.GetButton(1), this.n6m?.OnClickCallBack.Bind(this.DSi)
    }
    xhf() {
        this.GetItem(4).GetAnchorOffset(), this.D6m()
    }
    D6m() {
        this.s6m = this.GetButton(2), this.s6m?.OnClickCallBack.Bind(this.NI1)
    }
    Dhf(e) {
        this.Ahf || (this.Phf -= e, this.Phf <= 0 && (this.Ahf = !0, ControllerHolder_1.ControllerHolder.MovieModeController.ResetMovieModeHideUi(!1)))
    }
    v0t() {
        this.LDe = ControllerHolder_1.ControllerHolder.MovieModeController.AddTick(this.OnTick)
    }
    S0t() {
        ControllerHolder_1.ControllerHolder.MovieModeController.RemoveTick(this.LDe), this.LDe = -1
    }
    Bhf() {
        var e, t, i = ControllerHolder_1.ControllerHolder.MovieModeController.GetAspectOffset();
        i ? (e = this.GetButton(1).RootUIComp.GetAnchorOffset(), t = this.GetItem(4).GetAnchorOffset(), i.IsWidthBlend ? (this.GetButton(1)?.RootUIComp.SetAnchorOffsetX(e.X - i.Offset), this.GetItem(4)?.SetAnchorOffsetX(t.X - i.Offset)) : (this.GetButton(1)?.RootUIComp.SetAnchorOffsetY(e.Y - i.Offset), this.GetItem(4)?.SetAnchorOffsetY(t.Y + i.Offset))) : Log_1.Log.CheckError() && Log_1.Log.Error("MovieMode", 87, "MovieModeUiView:MovieModeController.GetAspectOffset is undefined")
    }
    y6m() {
        this.q6m(), this.O6m(), this.Wmf()
    }
    q6m() {
        var e = this.OpenParam.IsEnableEsc ?? !1;
        this.n6m?.RootUIComp?.SetUIActive(!this.c6m && e && this.Ahf)
    }
    O6m() {
        var e = this.OpenParam.IsEnablePhoto ?? !1;
        this.s6m?.RootUIComp?.SetUIActive(!this.c6m && e && this.Ahf)
    }
    Wmf() {
        this.a6m?.RootUIComp.SetUIActive(this.c6m)
    }
    jxf() {
        this.TDe = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            ControllerHolder_1.ControllerHolder.MovieModeController.ResetMovieModeHideUi(!0), this.t91()
        }, ModelManager_1.ModelManager.MovieModeModel.MovieModeHideUiTimeThreshold)
    }
    t91() {
        this.TDe && TimerSystem_1.GameplayTimerSystem.Has(this.TDe) && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe), this.TDe = void 0)
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputAnyKey, this.rAt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MovieModeHideUiChange, this.Rmf)
    }
    ActivateTimer() {
        this.t91(), this.jxf()
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputAnyKey, this.rAt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MovieModeHideUiChange, this.Rmf)
    }
    OnBeforeDestroy() {
        this.S0t(), this.kre(), this.t91()
    }
}
exports.MovieModeUiView = MovieModeUiView;
//# sourceMappingURL=MovieModeUiView.js.map
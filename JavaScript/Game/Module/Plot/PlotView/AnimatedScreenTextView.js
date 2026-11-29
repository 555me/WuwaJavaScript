"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AnimatedScreenTextView = void 0;
const UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../GlobalData");
PianoSubtitleAnimPlayer_1 = require("../../../LevelGamePlay/PianoGameplay/PianoSubtitleAnimPlayer");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
LguiUtil_1 = require("../../Util/LguiUtil");
PlotTextAudioComponent_1 = require("./PlotComponent/PlotTextAudioComponent");
PlotTextWriterComponent_1 = require("./PlotComponent/PlotTextWriterComponent");
class AnimatedScreenTextView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.OPt = void 0;
        this.e$S = void 0;
        this.xC0 = void 0;
        this.y5r = void 0;
        this.l1E = new PianoSubtitleAnimPlayer_1.PianoSubtitleAnimPlayer;
        this._1E = 0;
        this.u1E = 0;
        this.KC0 = void 0;
        this.uYS = -1;
        this.A1E = !1;
        this.gYS = !1;
        this.h1E = !1;
        this.kQ_ = !1;
        this.CYS = void 0;
        this.mYS = 0;
        this.k$M = !1;
        this.MYS = () =>
        {
            var t, i, s;
            this.e$S && this.OPt && (t = this.RootItem?.GetWidth() ?? 0; i = this.RootItem?.GetHeight() ?? 0, t <= 0 || i <= 0 || (void 0 !== (s = this.OPt.Position).X && this.e$S.SetAnchorOffsetX(t * s.X), void 0 !== s.Y && this.e$S.SetAnchorOffsetY(i * s.Y), (s = this.OPt.TextBoxSize).X && 0 < s.X && this.e$S.SetWidth(t * s.X), s.Y && 0 < s.Y && this.e$S.SetHeight(i * s.Y)))
        };
        this.yYS = () =>
        {
            this.kQ_ || (this.uYS++; this.KC0 = this.OPt.TalkItems[this.uYS]; this.KC0 ? (this.e$S.SetText(""); this.h1E = !0; this.gYS = !0; this.y5r.TryPlayTalkAudioByTalkItem(this.KC0) || this.wvo()) : this.U1E())
        };
        this.m1E = () =>
        {
            this.A1E && (this.A1E = !1; this.g1E())
        };
        this.Rlg = () =>
        {
            this.h1E && this.v1E()
        };
        this.wvo = () =>
        {
            this.gYS && (this.gYS = !1; this.h1E ? this.v1E() : this.g1E())
        };
        this.f1E = () =>
        {
            this.C1E(), !this.kQ_ && this.KC0 && this.l1E.PlayOut(this.u1E; this.B1E)
        };
        this.B1E = () =>
        {
            this.x1E();
            this.yYS()
        };
        this.x1E = () =>
        {
            this.k$M = !1;
            this.KC0 = void 0;
            this.e$S?.SetUIActive(!1)
        };
        this.G$M = (t, i) =>
        {
            var s = !0 === this.CYS?.Valid();
            this.C1E(), t ? this.mYS = i : this.OPt && (this.mYS = 1e3 * this.OPt.DisplayDuration), (s || this.k$M) && this.g1E()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    OnStart()
    {
        this.e$S = this.GetText(0);
        this.e$S?.SetUIActive(!1);
        this.RootItem?.SetRaycastTarget(!1);
        var t = this.OpenParam;
        t && this.e$S ? (this.e$S.SetRaycastTarget(!1); this.e$S.SetAnchorHAlign(1); this.e$S.SetAnchorVAlign(3); this.e$S.SetOverflowType(3); this.e$S.bBestFit = !0; this.RootItem?.SetAnchorAlign(4, 4); this.RootItem?.SetStretchLeft(0); this.RootItem?.SetStretchRight(0); this.RootItem?.SetStretchTop(0); this.RootItem?.SetStretchBottom(0); this.l1E.Init(this.e$S; this.GetItem(1); this.GetItem(2); this.GetItem(3); this.GetItem(4)); this.k1E(); this.y5r = new PlotTextAudioComponent_1.PlotTextAudioComponent; this.y5r.Init(
        {
            OnAudioStartDelegate: this.Rlg,
            OnAudioEndDelegate: this.wvo,
            OnAudioLoadTimeoutDelegate: this.wvo
        }); this._wy(t)) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 119, "独立字幕参数无效或文本组件缺失")
    }
    TryRestart(t)
    {
        return !(!this.IsShow || this.kQ_ || this.WaitToDestroy || this.ClosePromise || (this.d1E(); this._wy(t); this.MYS(); this.uYS = -1; this.yYS(), 0))
    }
    _wy(t)
    {
        this.OPt = t;
        this._1E = t.FadeInEffect ?? 0;
        this.u1E = t.FadeOutEffect ?? 0;
        this.e$S.SetFontSize(t.FontSize), ControllerHolder_1.ControllerHolder.AnimatedScreenTextController.UiTextDebugEnable ? this.mYS = ControllerHolder_1.ControllerHolder.AnimatedScreenTextController.UiTextDebugFixedDuration ?? 0 : this.mYS = 1e3 * t.DisplayDuration
    }
    k1E()
    {
        var t = this.e$S.GetOwner();
        i = t?.GetComponentByClass(UE.UIEffectTextAnimation.StaticClass());
        t = t?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        i && t?.GetPlayTween() && (this.xC0 = new PlotTextWriterComponent_1.PlotTextWriterComponent; this.xC0.Init(
        {
            TextComponent: this.e$S,
            TextAnimComp: i,
            TweenComp: t,
            OnAnimCompleteDelegate: this.m1E
        }))
    }
    OnBeforeShow()
    {
        this.WaitToDestroy || this.ClosePromise || (this.OPt && this.e$S ? (this.e$S.SetUIActive(!1); this.MYS(); this.yYS()) : this.CloseMe())
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged; this.MYS), EventSystem_1.EventSystem.AddWithTarget(ControllerHolder_1.ControllerHolder.AnimatedScreenTextController, EventDefine_1.EEventName.OnUiTextEnableUseDebugFixedDuration; this.G$M)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged; this.MYS), EventSystem_1.EventSystem.RemoveWithTarget(ControllerHolder_1.ControllerHolder.AnimatedScreenTextController, EventDefine_1.EEventName.OnUiTextEnableUseDebugFixedDuration; this.G$M)
    }
    OnTick(t)
    {
        Info_1.Info.IsBuildShipping || this.O$M()
    }
    v1E()
    {
        this.h1E = !1, LguiUtil_1.LguiUtil.SetLocalTextNew(this.e$S; this.KC0.TidTalk ?? "");
        this.e$S.SetUIActive(!0);
        this.A1E = !0;
        this.l1E.HasFadeIn(this._1E) ? this.l1E.PlayIn(this._1E; this.m1E) : this.xC0 ? this.xC0.Play() : (this.l1E.ShowImmediately(); this.m1E())
    }
    g1E()
    {
        var t;
        this.kQ_ || !this.KC0 || this.A1E || this.gYS || this.CYS || ((t = this.mYS) < 0 ? this.k$M = !0 : (this.k$M = !1; this.CYS = t < TimerSystem_1.MIN_TIME ? TimerSystem_1.TimerSystem.Next(this.f1E) : TimerSystem_1.TimerSystem.Delay(this.f1E, t)))
    }
    U1E()
    {
        this.kQ_ = !0;
        var t = this.OPt.OnFinished;
        this.CloseMe(), t?.()
    }
    OnBeforeHide()
    {
        this.kQ_ = !0;
        this.d1E()
    }
    OnBeforeDestroy()
    {
        this.xC0?.Clear();
        this.xC0 = void 0;
        this.y5r = void 0;
        this.l1E.Clear();
        this.OPt = void 0;
        this.e$S = void 0
    }
    d1E()
    {
        this.E1E();
        this.l1E.Stop();
        this.x1E()
    }
    E1E()
    {
        this.h1E = !1;
        this.A1E = !1;
        this.gYS = !1;
        this.C1E();
        this.xC0?.Stop();
        this.y5r?.StopAudio()
    }
    C1E()
    {
        this.CYS?.Valid() && TimerSystem_1.TimerSystem.Remove(this.CYS);
        this.CYS = void 0
    }
    O$M()
    {
        var t, i, s, e, h;
        ControllerHolder_1.ControllerHolder.AnimatedScreenTextController.UiTextDebugShowWidthHeightRatio && this.e$S?.bIsUIActive && (t = GlobalData_1.GlobalData.World.GetWorld()) && (e = this.RootItem.GetWidth(); h = this.RootItem.GetHeight(); i = this.e$S.GetWidth() / e; s = this.e$S.GetHeight() / h; e = this.e$S.GetAnchorOffsetX() / e; h = this.e$S.GetAnchorOffsetY() / h, UE.KismetSystemLibrary.PrintString(t, `当前UI字幕宽高比: [${i}:${s}]
 当前UI字幕位置比例: [${e}:${h}]`, !0, !0, new UE.LinearColor(0, 1, 0, 1), 5))
    }
}
exports.AnimatedScreenTextView = AnimatedScreenTextView;
//# sourceMappingURL=AnimatedScreenTextView.js.map

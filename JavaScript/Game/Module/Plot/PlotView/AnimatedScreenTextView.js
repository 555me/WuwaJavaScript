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
        this.aOS = void 0;
        this.xC0 = void 0;
        this.y5r = void 0;
        this.B6M = new PianoSubtitleAnimPlayer_1.PianoSubtitleAnimPlayer;
        this.x6M = 0;
        this.k6M = 0;
        this.KC0 = void 0;
        this.O3S = -1;
        this.r7M = !1;
        this.V3S = !1;
        this.U6M = !1;
        this.kQ_ = !1;
        this.j3S = void 0;
        this.N3S = 0;
        this.xDM = !1;
        this.X3S = () =>
        {
            var t, i, s;
            this.aOS && this.OPt && (t = this.RootItem?.GetWidth() ?? 0; i = this.RootItem?.GetHeight() ?? 0, t <= 0 || i <= 0 || (void 0 !== (s = this.OPt.Position).X && this.aOS.SetAnchorOffsetX(t * s.X), void 0 !== s.Y && this.aOS.SetAnchorOffsetY(i * s.Y), (s = this.OPt.TextBoxSize).X && 0 < s.X && this.aOS.SetWidth(t * s.X), s.Y && 0 < s.Y && this.aOS.SetHeight(i * s.Y)))
        };
        this.K3S = () =>
        {
            this.kQ_ || (this.O3S++; this.KC0 = this.OPt.TalkItems[this.O3S]; this.KC0 ? (this.aOS.SetText(""); this.U6M = !0; this.V3S = !0; this.y5r.TryPlayTalkAudioByTalkItem(this.KC0) || this.wvo()) : this.o7M())
        };
        this.q6M = () =>
        {
            this.r7M && (this.r7M = !1; this.F6M())
        };
        this.Rlg = () =>
        {
            this.U6M && this.j6M()
        };
        this.wvo = () =>
        {
            this.V3S && (this.V3S = !1; this.U6M ? this.j6M() : this.F6M())
        };
        this.N6M = () =>
        {
            this.V6M(), !this.kQ_ && this.KC0 && this.B6M.PlayOut(this.k6M; this.n7M)
        };
        this.n7M = () =>
        {
            this.s7M();
            this.K3S()
        };
        this.s7M = () =>
        {
            this.xDM = !1;
            this.KC0 = void 0;
            this.aOS?.SetUIActive(!1)
        };
        this.kDM = (t, i) =>
        {
            var s = !0 === this.j3S?.Valid();
            this.V6M(), t ? this.N3S = i : this.OPt && (this.N3S = 1e3 * this.OPt.DisplayDuration), (s || this.xDM) && this.F6M()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    OnStart()
    {
        this.aOS = this.GetText(0);
        this.aOS?.SetUIActive(!1);
        this.RootItem?.SetRaycastTarget(!1);
        var t = this.OpenParam;
        t && this.aOS ? (this.aOS.SetRaycastTarget(!1); this.aOS.SetAnchorHAlign(1); this.aOS.SetAnchorVAlign(3); this.aOS.SetOverflowType(3); this.aOS.bBestFit = !0; this.RootItem?.SetAnchorAlign(4, 4); this.RootItem?.SetStretchLeft(0); this.RootItem?.SetStretchRight(0); this.RootItem?.SetStretchTop(0); this.RootItem?.SetStretchBottom(0); this.B6M.Init(this.aOS; this.GetItem(1); this.GetItem(2); this.GetItem(3); this.GetItem(4)); this.a7M(); this.y5r = new PlotTextAudioComponent_1.PlotTextAudioComponent; this.y5r.Init(
        {
            OnAudioStartDelegate: this.Rlg,
            OnAudioEndDelegate: this.wvo,
            OnAudioLoadTimeoutDelegate: this.wvo
        }); this._wy(t)) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 119, "独立字幕参数无效或文本组件缺失")
    }
    TryRestart(t)
    {
        return !(!this.IsShow || this.kQ_ || this.WaitToDestroy || this.ClosePromise || (this.O6M(); this._wy(t); this.X3S(); this.O3S = -1; this.K3S(), 0))
    }
    _wy(t)
    {
        this.OPt = t;
        this.x6M = t.FadeInEffect ?? 0;
        this.k6M = t.FadeOutEffect ?? 0;
        this.aOS.SetFontSize(t.FontSize), ControllerHolder_1.ControllerHolder.AnimatedScreenTextController.UiTextDebugEnable ? this.N3S = ControllerHolder_1.ControllerHolder.AnimatedScreenTextController.UiTextDebugFixedDuration ?? 0 : this.N3S = 1e3 * t.DisplayDuration
    }
    a7M()
    {
        var t = this.aOS.GetOwner();
        i = t?.GetComponentByClass(UE.UIEffectTextAnimation.StaticClass());
        t = t?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass());
        i && t?.GetPlayTween() && (this.xC0 = new PlotTextWriterComponent_1.PlotTextWriterComponent; this.xC0.Init(
        {
            TextComponent: this.aOS,
            TextAnimComp: i,
            TweenComp: t,
            OnAnimCompleteDelegate: this.q6M
        }))
    }
    OnBeforeShow()
    {
        this.WaitToDestroy || this.ClosePromise || (this.OPt && this.aOS ? (this.aOS.SetUIActive(!1); this.X3S(); this.K3S()) : this.CloseMe())
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UIViewPortSizeChanged; this.X3S), EventSystem_1.EventSystem.AddWithTarget(ControllerHolder_1.ControllerHolder.AnimatedScreenTextController, EventDefine_1.EEventName.OnUiTextEnableUseDebugFixedDuration; this.kDM)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UIViewPortSizeChanged; this.X3S), EventSystem_1.EventSystem.RemoveWithTarget(ControllerHolder_1.ControllerHolder.AnimatedScreenTextController, EventDefine_1.EEventName.OnUiTextEnableUseDebugFixedDuration; this.kDM)
    }
    OnTick(t)
    {
        Info_1.Info.IsBuildShipping || this.GDM()
    }
    j6M()
    {
        this.U6M = !1, LguiUtil_1.LguiUtil.SetLocalTextNew(this.aOS; this.KC0.TidTalk ?? "");
        this.aOS.SetUIActive(!0);
        this.r7M = !0;
        this.B6M.HasFadeIn(this.x6M) ? this.B6M.PlayIn(this.x6M; this.q6M) : this.xC0 ? this.xC0.Play() : (this.B6M.ShowImmediately(); this.q6M())
    }
    F6M()
    {
        var t;
        this.kQ_ || !this.KC0 || this.r7M || this.V3S || this.j3S || ((t = this.N3S) < 0 ? this.xDM = !0 : (this.xDM = !1; this.j3S = t < TimerSystem_1.MIN_TIME ? TimerSystem_1.TimerSystem.Next(this.N6M) : TimerSystem_1.TimerSystem.Delay(this.N6M, t)))
    }
    o7M()
    {
        this.kQ_ = !0;
        var t = this.OPt.OnFinished;
        this.CloseMe(), t?.()
    }
    OnBeforeHide()
    {
        this.kQ_ = !0;
        this.O6M()
    }
    OnBeforeDestroy()
    {
        this.xC0?.Clear();
        this.xC0 = void 0;
        this.y5r = void 0;
        this.B6M.Clear();
        this.OPt = void 0;
        this.aOS = void 0
    }
    O6M()
    {
        this.Q6M();
        this.B6M.Stop();
        this.s7M()
    }
    Q6M()
    {
        this.U6M = !1;
        this.r7M = !1;
        this.V3S = !1;
        this.V6M();
        this.xC0?.Stop();
        this.y5r?.StopAudio()
    }
    V6M()
    {
        this.j3S?.Valid() && TimerSystem_1.TimerSystem.Remove(this.j3S);
        this.j3S = void 0
    }
    GDM()
    {
        var t, i, s, e, h;
        ControllerHolder_1.ControllerHolder.AnimatedScreenTextController.UiTextDebugShowWidthHeightRatio && this.aOS?.bIsUIActive && (t = GlobalData_1.GlobalData.World.GetWorld()) && (e = this.RootItem.GetWidth(); h = this.RootItem.GetHeight(); i = this.aOS.GetWidth() / e; s = this.aOS.GetHeight() / h; e = this.aOS.GetAnchorOffsetX() / e; h = this.aOS.GetAnchorOffsetY() / h, UE.KismetSystemLibrary.PrintString(t, `当前UI字幕宽高比: [${i}:${s}]
 当前UI字幕位置比例: [${e}:${h}]`, !0, !0, new UE.LinearColor(0, 1, 0, 1), 5))
    }
}
exports.AnimatedScreenTextView = AnimatedScreenTextView;
//# sourceMappingURL=AnimatedScreenTextView.js.map

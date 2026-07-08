"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LetterContentItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
PlotComponentUtils_1 = require("../../Plot/PlotView/PlotComponent/PlotComponentUtils");
PlotTextAudioComponent_1 = require("../../Plot/PlotView/PlotComponent/PlotTextAudioComponent");
PlotTextWriterComponent_1 = require("../../Plot/PlotView/PlotComponent/PlotTextWriterComponent");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../Util/LguiUtil");
class LetterContentItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.LC0 = void 0;
        this.y5r = void 0;
        this.wC0 = void 0;
        this.bC0 = 0;
        this.PC0 = 0;
        this.AC0 = -1;
        this.sye = !1;
        this.dIv = !1;
        this.Otr = void 0;
        this.Rlg = () =>
        {
            var t = (this.y5r?.GetAudioDuration() ?? 0) / CommonDefine_1.MILLIONSECOND_PER_SECOND;
            this.UC0(Math.max(this.PC0, t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    Refresh(t, i, e)
    {
        var o, s, r;
        this.AC0 !== t.Id && (this.AC0 = t.Id; this.sye = !1; this.dIv = !1; this.Otr = void 0; this.DC0(); o = this.GetText(0)) && (t.TidTalk ? LguiUtil_1.LguiUtil.SetLocalTextNew(o, t.TidTalk) : o.SetText(""); o.SetAlpha("InnerVoice" === t.Style?.Type ? .67 : 1); s = (r = o.GetOwner())?.GetComponentByClass(UE.UIEffectTextAnimation.StaticClass()); r = r?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), s && r ? (this.LC0 = new PlotTextWriterComponent_1.PlotTextWriterComponent; this.LC0.Init(
        {
            TextComponent: o,
            TextAnimComp: s,
            TweenComp: r
        }); this.PC0 = PlotComponentUtils_1.PlotComponentUtils.GetTextWriterAnimDuration(t, o, PlotComponentUtils_1.PlotComponentUtils.GetTextWriterAnimSpeed(!1)); this.LC0.SetPlayDuration(this.PC0); this.y5r = new PlotTextAudioComponent_1.PlotTextAudioComponent; this.y5r.Init(
        {
            OnAudioStartDelegate: this.Rlg
        }); this.y5r.TryPlayTalkAudioByTalkItem(t); this.bC0 = Date.now() + PlotComponentUtils_1.PlotComponentUtils.GetTalkWaitTime(t); this.sye = !0; this.LC0.Play(); this.UC0(this.PC0)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[LetterContentItem] 文本打字机组件缺失", ["TalkId", t.Id]))
    }
    ForceComplete()
    {
        this.sye && (this.LC0?.JumpToEnd(); this.y5r?.StopAudio(); this.xC0(); this.bC0 = 0; this.sye = !1; this.mIv())
    }
    IsInProtectTime()
    {
        return Date.now() < this.bC0
    }
    GetProtectRemainingMs()
    {
        return Math.max(0; this.bC0 - Date.now())
    }
    IsFinished()
    {
        return this.dIv
    }
    SetOnFinished(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] ContentItem.SetOnFinished", ["TalkId";
this.AC0], ["HasFiredFinished";
this.dIv]);
        this.dIv ? t() : this.Otr = t
    }
    GetKey(t)
    {
        return t.Id
    }
    OnBeforeDestroy()
    {
        this.DC0()
    }
    UC0(t)
    {
        this.xC0();
        t = Math.max(0, Math.floor(t * CommonDefine_1.MILLIONSECOND_PER_SECOND));
        t <= 0 ? (this.sye = !1; this.mIv()) : this.wC0 = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.wC0 = void 0;
            this.sye = !1;
            this.mIv()
        }, t)
    }
    mIv()
    {
        var t;
        this.dIv || (this.dIv = !0; t = this.Otr; this.Otr = void 0, t?.())
    }
    xC0()
    {
        this.wC0 && (TimerSystem_1.GameplayTimerSystem.Remove(this.wC0); this.wC0 = void 0)
    }
    DC0()
    {
        this.xC0();
        this.LC0?.Clear();
        this.LC0 = void 0;
        this.y5r?.StopAudio();
        this.y5r = void 0
    }
}
exports.LetterContentItem = LetterContentItem;
//# sourceMappingURL=LetterContentItem.js.map

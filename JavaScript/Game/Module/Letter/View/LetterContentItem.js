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
        this.xC0 = void 0;
        this.y5r = void 0;
        this.BC0 = void 0;
        this.kC0 = 0;
        this.qC0 = 0;
        this.GC0 = -1;
        this.sye = !1;
        this.lkv = !1;
        this.Otr = void 0;
        this.Rlg = () =>
        {
            var t = (this.y5r?.GetAudioDuration() ?? 0) / CommonDefine_1.MILLIONSECOND_PER_SECOND;
            this.OC0(Math.max(this.qC0, t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    Refresh(t, i, e)
    {
        var o, s, r;
        this.GC0 !== t.Id && (this.GC0 = t.Id; this.sye = !1; this.lkv = !1; this.Otr = void 0; this.FC0(); o = this.GetText(0)) && (t.TidTalk ? LguiUtil_1.LguiUtil.SetLocalTextNew(o, t.TidTalk) : o.SetText(""); o.SetAlpha("InnerVoice" === t.Style?.Type ? .67 : 1); s = (r = o.GetOwner())?.GetComponentByClass(UE.UIEffectTextAnimation.StaticClass()); r = r?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), s && r ? (this.xC0 = new PlotTextWriterComponent_1.PlotTextWriterComponent; this.xC0.Init(
        {
            TextComponent: o,
            TextAnimComp: s,
            TweenComp: r
        }); this.qC0 = PlotComponentUtils_1.PlotComponentUtils.GetTextWriterAnimDuration(t, o, PlotComponentUtils_1.PlotComponentUtils.GetTextWriterAnimSpeed(!1)); this.xC0.SetPlayDuration(this.qC0); this.y5r = new PlotTextAudioComponent_1.PlotTextAudioComponent; this.y5r.Init(
        {
            OnAudioStartDelegate: this.Rlg
        }); this.y5r.TryPlayTalkAudioByTalkItem(t); this.kC0 = Date.now() + PlotComponentUtils_1.PlotComponentUtils.GetTalkWaitTime(t); this.sye = !0; this.xC0.Play(); this.OC0(this.qC0)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[LetterContentItem] 文本打字机组件缺失", ["TalkId", t.Id]))
    }
    ForceComplete()
    {
        this.sye && (this.xC0?.JumpToEnd(); this.y5r?.StopAudio(); this.NC0(); this.kC0 = 0; this.sye = !1; this._kv())
    }
    IsInProtectTime()
    {
        return Date.now() < this.kC0
    }
    GetProtectRemainingMs()
    {
        return Math.max(0; this.kC0 - Date.now())
    }
    IsFinished()
    {
        return this.lkv
    }
    SetOnFinished(t)
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] ContentItem.SetOnFinished", ["TalkId";
this.GC0], ["HasFiredFinished";
this.lkv]);
        this.lkv ? t() : this.Otr = t
    }
    GetKey(t)
    {
        return t.Id
    }
    OnBeforeDestroy()
    {
        this.FC0()
    }
    OC0(t)
    {
        this.NC0();
        t = Math.max(0, Math.floor(t * CommonDefine_1.MILLIONSECOND_PER_SECOND));
        t <= 0 ? (this.sye = !1; this._kv()) : this.BC0 = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.BC0 = void 0;
            this.sye = !1;
            this._kv()
        }, t)
    }
    _kv()
    {
        var t;
        this.lkv || (this.lkv = !0; t = this.Otr; this.Otr = void 0, t?.())
    }
    NC0()
    {
        this.BC0 && (TimerSystem_1.GameplayTimerSystem.Remove(this.BC0); this.BC0 = void 0)
    }
    FC0()
    {
        this.NC0();
        this.xC0?.Clear();
        this.xC0 = void 0;
        this.y5r?.StopAudio();
        this.y5r = void 0
    }
}
exports.LetterContentItem = LetterContentItem;
//# sourceMappingURL=LetterContentItem.js.map

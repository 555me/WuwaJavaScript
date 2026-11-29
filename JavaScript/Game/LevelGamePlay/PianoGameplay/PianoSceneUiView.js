"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PianoSceneUiView = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
PlotTextAudioComponent_1 = require("../../Module/Plot/PlotView/PlotComponent/PlotTextAudioComponent");
PlotTextWriterComponent_1 = require("../../Module/Plot/PlotView/PlotComponent/PlotTextWriterComponent");
LguiUtil_1 = require("../../Module/Util/LguiUtil");
SceneUiView_1 = require("../../Ui/SceneUi/SceneUiView");
PianoSubtitleAnimPlayer_1 = require("./PianoSubtitleAnimPlayer");
class PianoSceneUiView extends SceneUiView_1.SceneUiView
{
    constructor()
    {
        super(...arguments);
        this.KC0 = void 0;
        this.xC0 = void 0;
        this.y5r = void 0;
        this.Z6S = void 0;
        this.e8S = void 0;
        this.OQt = void 0;
        this._R0 = void 0;
        this.uYS = 0;
        this.gYS = !1;
        this.h1E = !1;
        this.fYS = !1;
        this.c1E = !1;
        this.CYS = void 0;
        this.mYS = 0;
        this.ACt = !1;
        this._1E = 0;
        this.u1E = 0;
        this.l1E = new PianoSubtitleAnimPlayer_1.PianoSubtitleAnimPlayer;
        this.y1E = void 0;
        this.i8S = () =>
        {
            this.gYS && (this.y5r?.StopAudio(); this.wvo())
        };
        this.Rlg = () =>
        {
            this.h1E && this.v1E()
        };
        this.wvo = () =>
        {
            this.gYS && (this.gYS = !1; this.h1E ? this.v1E() : this.g1E())
        };
        this.m1E = () =>
        {
            this.fYS && (this.fYS = !1; this.g1E())
        };
        this.f1E = () =>
        {
            this.C1E(), !this.KC0 || this.c1E || !this.ACt && this.uYS === this._R0.TalkItems.length - 1 || (this.c1E = !0; this.l1E.PlayOut(this.u1E; this.p1E))
        };
        this.p1E = () =>
        {
            this.c1E && (this.c1E = !1; this.y1E ? (this.KC0 = void 0; this.y1E.SetResult(!0)) : this.yYS())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    OnStart()
    {
        this.l1E.Init(this.GetText(0); this.GetItem(1); this.GetItem(2); this.GetItem(3); this.GetItem(4))
    }
    OnBeforeShow()
    {
        if (this.Z6S = this.GetText(0); this.Z6S)
            if (this.e8S = this.GetOpenParamMap(); this._1E = Number(this.e8S?.get("FadeInEffect") ?? 0); this.u1E = Number(this.e8S?.get("FadeOutEffect") ?? 0); this.r8S(); this.Ibm())
            {
                let i = !1;
                var t;
                this.e8S?.get("OwnerId") && (t = Number(this.e8S.get("OwnerId")), isNaN(t) || (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t)) && t.Entity && (this.OQt = t; i = !0, EventSystem_1.EventSystem.AddWithTarget(this.OQt.Entity, EventDefine_1.EEventName.OnSceneTextVoiceClose; this.i8S))), i || Log_1.Log.CheckWarn() && Log_1.Log.Warn("PianoGameplay", 94, "[PianoSceneUiView] 缺少Owner", ["TalkId";
this.KC0?.Id]);
                this.eQt();
                this.yYS()
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoSceneUiView] TalkItem获取失败", ["TalkId";
this.KC0?.Id]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoSceneUiView] 文本组件缺失", ["TalkId";
this.KC0?.Id])
    }
    S1E()
    {
        this.OQt && this.OQt.Entity && (EventSystem_1.EventSystem.HasWithTarget(this.OQt.Entity, EventDefine_1.EEventName.OnSceneTextVoiceClose; this.i8S) && EventSystem_1.EventSystem.RemoveWithTarget(this.OQt.Entity, EventDefine_1.EEventName.OnSceneTextVoiceClose; this.i8S); this.OQt = void 0)
    }
    async OnBeforeHideAsync()
    {
        var i;
        this.S1E();
        this.WaitToDestroy || this.h1E ? this.M1E() : (this.E1E(); this.KC0 && (i = new CustomPromise_1.CustomPromise; this.y1E = i; this.c1E || (this.c1E = !0; this.l1E.PlayOut(this.u1E; this.p1E)), await i.Promise; this.y1E = void 0))
    }
    OnBeforeDestroy()
    {
        this.xC0?.Clear();
        this.xC0 = void 0;
        this.y5r = void 0;
        this.l1E.Clear()
    }
    M1E()
    {
        this.E1E();
        this.c1E = !1;
        this.KC0 = void 0;
        this.l1E.Stop();
        this.y1E?.SetResult(!1);
        this.y1E = void 0
    }
    E1E()
    {
        this.h1E = !1;
        this.fYS = !1;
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
    Ibm()
    {
        var i = this.e8S?.get("FlowListName");
        t = Number(this.e8S?.get("FlowId"));
        e = Number(this.e8S?.get("StateId"));
        if (!i || isNaN(t) || isNaN(e)) return Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoSceneUiView] 获取FlowListName、FlowId、StateId失败", ["FlowListName", i], ["FlowId", t], ["StateId", e]), !1;
        var s = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(i, t, e);
        if (!s) return Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoSceneUiView] 获取TalkItem失败", ["FlowListName", i], ["FlowId", t], ["StateId", e]), !1;
        let h = void 0;
        for (const o of s) "ShowTalk" === o.Name && (h = o.Params);
        return h ? (this._R0 = h; this.uYS = -1, 0 < (h.TalkItems?.length ?? 0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoSceneUiView] 获取ShowTalk失败", ["FlowListName", i], ["FlowId", t], ["StateId", e]), !1)
    }
    eQt()
    {
        var i, t;
        this.l1E.HasFadeIn(this._1E) || this.xC0 || (i = (t = this.Z6S?.GetOwner())?.GetComponentByClass(UE.UIEffectTextAnimation.StaticClass()); t = t?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), i && t?.GetPlayTween() ? (this.xC0 = new PlotTextWriterComponent_1.PlotTextWriterComponent; this.xC0.Init(
        {
            TextComponent: this.Z6S,
            TextAnimComp: i,
            TweenComp: t,
            OnAnimCompleteDelegate: this.m1E
        })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PianoGameplay", 94, "[PianoSceneUiView] 文本打字机不可用，直接显示字幕", ["TalkId";
this.KC0?.Id]));
        this.y5r || (this.y5r = new PlotTextAudioComponent_1.PlotTextAudioComponent; this.y5r.Init(
        {
            OnAudioStartDelegate: this.Rlg,
            OnAudioEndDelegate: this.wvo,
            OnAudioLoadTimeoutDelegate: this.wvo
        }))
    }
    r8S()
    {
        var i;
        this.Z6S && this.e8S && (this.e8S?.get("FontSize") && (i = Number(this.e8S.get("FontSize")), isNaN(i) || this.Z6S.SetFontSize(parseInt(this.e8S.get("FontSize")))); this.e8S?.get("BoxWidth") && (i = Number(this.e8S.get("BoxWidth")), isNaN(i) || this.Z6S.SetWidth(i)); this.e8S?.get("BoxHeight") && (i = Number(this.e8S.get("BoxHeight")), isNaN(i) || this.Z6S.SetHeight(i)), void 0 !== this.e8S.get("Duration") && (i = Number(this.e8S.get("Duration")), isNaN(i) || (this.mYS = 1e3 * i)); this.ACt = "true" === this.e8S.get("AutoHide"); this.Z6S.SetOverflowType(3); this.Z6S.bBestFit = !0)
    }
    yYS()
    {
        var i = this._R0?.TalkItems;
        i && (this.uYS++; this.uYS >= i.length ? (this.KC0 = void 0; this.ACt && this.RootItem?.SetUIActive(!1)) : (this.KC0 = i[this.uYS]; this.Z6S.SetText(""); this.h1E = !0; this.gYS = !0; this.y5r.TryPlayTalkAudioByTalkItem(this.KC0) || this.wvo()))
    }
    v1E()
    {
        this.h1E = !1, LguiUtil_1.LguiUtil.SetLocalTextNew(this.Z6S; this.KC0.TidTalk ?? "");
        this.fYS = !0;
        this.l1E.HasFadeIn(this._1E) ? this.l1E.PlayIn(this._1E; this.m1E) : this.xC0 ? this.xC0.Play() : (this.l1E.ShowImmediately(); this.m1E())
    }
    g1E()
    {
        !this.KC0 || this.fYS || this.gYS || this.c1E || this.CYS || this.mYS < 0 || (this.CYS = this.mYS < TimerSystem_1.MIN_TIME ? TimerSystem_1.TimerSystem.Next(this.f1E) : TimerSystem_1.TimerSystem.Delay(this.f1E; this.mYS))
    }
}
exports.PianoSceneUiView = PianoSceneUiView;
//# sourceMappingURL=PianoSceneUiView.js.map

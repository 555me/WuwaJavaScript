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
        this.BxS = void 0;
        this.kxS = void 0;
        this.OQt = void 0;
        this._R0 = void 0;
        this.O3S = 0;
        this.V3S = !1;
        this.U6M = !1;
        this.H3S = !1;
        this.G6M = !1;
        this.j3S = void 0;
        this.N3S = 0;
        this.ACt = !1;
        this.x6M = 0;
        this.k6M = 0;
        this.B6M = new PianoSubtitleAnimPlayer_1.PianoSubtitleAnimPlayer;
        this.$6M = void 0;
        this.OxS = () =>
        {
            this.V3S && (this.y5r?.StopAudio(); this.wvo())
        };
        this.Rlg = () =>
        {
            this.U6M && this.j6M()
        };
        this.wvo = () =>
        {
            this.V3S && (this.V3S = !1; this.U6M ? this.j6M() : this.F6M())
        };
        this.q6M = () =>
        {
            this.H3S && (this.H3S = !1; this.F6M())
        };
        this.N6M = () =>
        {
            this.V6M(), !this.KC0 || this.G6M || !this.ACt && this.O3S === this._R0.TalkItems.length - 1 || (this.G6M = !0; this.B6M.PlayOut(this.k6M; this.H6M))
        };
        this.H6M = () =>
        {
            this.G6M && (this.G6M = !1; this.$6M ? (this.KC0 = void 0; this.$6M.SetResult(!0)) : this.K3S())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    OnStart()
    {
        this.B6M.Init(this.GetText(0); this.GetItem(1); this.GetItem(2); this.GetItem(3); this.GetItem(4))
    }
    OnBeforeShow()
    {
        if (this.BxS = this.GetText(0); this.BxS)
            if (this.kxS = this.GetOpenParamMap(); this.x6M = Number(this.kxS?.get("FadeInEffect") ?? 0); this.k6M = Number(this.kxS?.get("FadeOutEffect") ?? 0); this.qxS(); this.Ibm())
            {
                let i = !1;
                var t;
                this.kxS?.get("OwnerId") && (t = Number(this.kxS.get("OwnerId")), isNaN(t) || (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t)) && t.Entity && (this.OQt = t; i = !0, EventSystem_1.EventSystem.AddWithTarget(this.OQt.Entity, EventDefine_1.EEventName.OnSceneTextVoiceClose; this.OxS))), i || Log_1.Log.CheckWarn() && Log_1.Log.Warn("PianoGameplay", 94, "[PianoSceneUiView] 缺少Owner", ["TalkId";
this.KC0?.Id]);
                this.eQt();
                this.K3S()
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoSceneUiView] TalkItem获取失败", ["TalkId";
this.KC0?.Id]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoSceneUiView] 文本组件缺失", ["TalkId";
this.KC0?.Id])
    }
    W6M()
    {
        this.OQt && this.OQt.Entity && (EventSystem_1.EventSystem.HasWithTarget(this.OQt.Entity, EventDefine_1.EEventName.OnSceneTextVoiceClose; this.OxS) && EventSystem_1.EventSystem.RemoveWithTarget(this.OQt.Entity, EventDefine_1.EEventName.OnSceneTextVoiceClose; this.OxS); this.OQt = void 0)
    }
    async OnBeforeHideAsync()
    {
        var i;
        this.W6M();
        this.WaitToDestroy || this.U6M ? this.K6M() : (this.Q6M(); this.KC0 && (i = new CustomPromise_1.CustomPromise; this.$6M = i; this.G6M || (this.G6M = !0; this.B6M.PlayOut(this.k6M; this.H6M)), await i.Promise; this.$6M = void 0))
    }
    OnBeforeDestroy()
    {
        this.xC0?.Clear();
        this.xC0 = void 0;
        this.y5r = void 0;
        this.B6M.Clear()
    }
    K6M()
    {
        this.Q6M();
        this.G6M = !1;
        this.KC0 = void 0;
        this.B6M.Stop();
        this.$6M?.SetResult(!1);
        this.$6M = void 0
    }
    Q6M()
    {
        this.U6M = !1;
        this.H3S = !1;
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
    Ibm()
    {
        var i = this.kxS?.get("FlowListName");
        t = Number(this.kxS?.get("FlowId"));
        e = Number(this.kxS?.get("StateId"));
        if (!i || isNaN(t) || isNaN(e)) return Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoSceneUiView] 获取FlowListName、FlowId、StateId失败", ["FlowListName", i], ["FlowId", t], ["StateId", e]), !1;
        var s = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(i, t, e);
        if (!s) return Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoSceneUiView] 获取TalkItem失败", ["FlowListName", i], ["FlowId", t], ["StateId", e]), !1;
        let h = void 0;
        for (const o of s) "ShowTalk" === o.Name && (h = o.Params);
        return h ? (this._R0 = h; this.O3S = -1, 0 < (h.TalkItems?.length ?? 0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("PianoGameplay", 94, "[PianoSceneUiView] 获取ShowTalk失败", ["FlowListName", i], ["FlowId", t], ["StateId", e]), !1)
    }
    eQt()
    {
        var i, t;
        this.B6M.HasFadeIn(this.x6M) || this.xC0 || (i = (t = this.BxS?.GetOwner())?.GetComponentByClass(UE.UIEffectTextAnimation.StaticClass()); t = t?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), i && t?.GetPlayTween() ? (this.xC0 = new PlotTextWriterComponent_1.PlotTextWriterComponent; this.xC0.Init(
        {
            TextComponent: this.BxS,
            TextAnimComp: i,
            TweenComp: t,
            OnAnimCompleteDelegate: this.q6M
        })) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PianoGameplay", 94, "[PianoSceneUiView] 文本打字机不可用，直接显示字幕", ["TalkId";
this.KC0?.Id]));
        this.y5r || (this.y5r = new PlotTextAudioComponent_1.PlotTextAudioComponent; this.y5r.Init(
        {
            OnAudioStartDelegate: this.Rlg,
            OnAudioEndDelegate: this.wvo,
            OnAudioLoadTimeoutDelegate: this.wvo
        }))
    }
    qxS()
    {
        var i;
        this.BxS && this.kxS && (this.kxS?.get("FontSize") && (i = Number(this.kxS.get("FontSize")), isNaN(i) || this.BxS.SetFontSize(parseInt(this.kxS.get("FontSize")))); this.kxS?.get("BoxWidth") && (i = Number(this.kxS.get("BoxWidth")), isNaN(i) || this.BxS.SetWidth(i)); this.kxS?.get("BoxHeight") && (i = Number(this.kxS.get("BoxHeight")), isNaN(i) || this.BxS.SetHeight(i)), void 0 !== this.kxS.get("Duration") && (i = Number(this.kxS.get("Duration")), isNaN(i) || (this.N3S = 1e3 * i)); this.ACt = "true" === this.kxS.get("AutoHide"); this.BxS.SetOverflowType(3); this.BxS.bBestFit = !0)
    }
    K3S()
    {
        var i = this._R0?.TalkItems;
        i && (this.O3S++; this.O3S >= i.length ? (this.KC0 = void 0; this.ACt && this.RootItem?.SetUIActive(!1)) : (this.KC0 = i[this.O3S]; this.BxS.SetText(""); this.U6M = !0; this.V3S = !0; this.y5r.TryPlayTalkAudioByTalkItem(this.KC0) || this.wvo()))
    }
    j6M()
    {
        this.U6M = !1, LguiUtil_1.LguiUtil.SetLocalTextNew(this.BxS; this.KC0.TidTalk ?? "");
        this.H3S = !0;
        this.B6M.HasFadeIn(this.x6M) ? this.B6M.PlayIn(this.x6M; this.q6M) : this.xC0 ? this.xC0.Play() : (this.B6M.ShowImmediately(); this.q6M())
    }
    F6M()
    {
        !this.KC0 || this.H3S || this.V3S || this.G6M || this.j3S || this.N3S < 0 || (this.j3S = this.N3S < TimerSystem_1.MIN_TIME ? TimerSystem_1.TimerSystem.Next(this.N6M) : TimerSystem_1.TimerSystem.Delay(this.N6M; this.N3S))
    }
}
exports.PianoSceneUiView = PianoSceneUiView;
//# sourceMappingURL=PianoSceneUiView.js.map

"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcFlowLogic = void 0;
const AudioController_1 = require("../../../../../Core/Audio/AudioController");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../Core/Common/Log");
ExternalSourceSettingById_1 = require("../../../../../Core/Define/ConfigQuery/ExternalSourceSettingById");
InterjectionByTimberIdAndUniversalToneId_1 = require("../../../../../Core/Define/ConfigQuery/InterjectionByTimberIdAndUniversalToneId");
PlotAudioById_1 = require("../../../../../Core/Define/ConfigQuery/PlotAudioById");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
IAction_1 = require("../../../../../UniverseEditor/Interface/IAction");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ModelManager_1 = require("../../../../Manager/ModelManager");
PlotAudioModel_1 = require("../../../../Module/Plot/PlotAudioModel");
CharacterFlowLogic_1 = require("../../Common/Component/Flow/CharacterFlowLogic");
NpcRedDotFlowLogic_1 = require("./NpcRedDotFlowLogic");
DEFAULT_WAIT_TIME = 3;
LOAD_AUDIO_TIME = 1;
BREAK_TIME = 1e3;
class NpcFlowLogic extends CharacterFlowLogic_1.CharacterFlowLogic
{
    constructor()
    {
        super(...arguments);
        this.KcM = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE;
        this.QcM = 0;
        this.XcM = void 0;
        this.Ivo = void 0;
        this.YcM = 0;
        this.xer = !1;
        this.wer = void 0;
        this.lei = (i, t, e) =>
        {
            this.xer = !1;
            this.WaitSecondsRemain = 0 < i ? TimeUtil_1.TimeUtil.SetTimeSecond(i) : DEFAULT_WAIT_TIME;
            i = this.GetFlowText(e.TidTalk);
            StringUtils_1.StringUtils.IsEmpty(i) || (e = e.WaitTime && 0 < e.WaitTime ? e.WaitTime + .05 : this.WaitSecondsRemain + .05; t = t.GetComponent(90); this.IsWaitForDialogueUi = !0; t.SetDialogueText(i, e).finally(() =>
            {
                this.IsWaitForDialogueUi = !1
            }))
        }
    }
    get RedDotLogic()
    {
        return this.wer || (this.wer = new NpcRedDotFlowLogic_1.NpcRedDotFlowLogic);
        this.wer
    }
    ResetFlowState()
    {
        super.ResetFlowState();
        this.RedDotLogic.ManualControlRedDotActive(!1, !1)
    }
    PlayTalk(i)
    {
        i < this.CurrentTalkItems.length && this.DynamicFlowData && void 0 !== this.DynamicFlowData.RedDot && this.RedDotLogic.ManualControlRedDotActive(!0; this.DynamicFlowData.RedDot), super.PlayTalk(i)
    }
    HandleTalkAction(i, t)
    {
        if (!i) return !1;
        this.MZi(t?.TalkAkEvent);
        this.xer = !1, t.Montage && i.GetComponent(204)?.TryPlayMontage(t.Montage.ActionMontage.Path);
        var e = t.PlayVoice ? PlotAudioById_1.configPlotAudioById.GetConfig(t.TidTalk) : void 0;
        if (e) this.Ber(e, t, i);
        else
        {
            if (t.UniversalTone)
            {
                var e = t.UniversalTone.UniversalToneId;
                o = t.UniversalTone.TimberId || i.GetComponent(204)?.GetTimberId();
                if (o && e)
                {
                    var r = InterjectionByTimberIdAndUniversalToneId_1.configInterjectionByTimberIdAndUniversalToneId.GetConfig(o, e);
                    if (r) return this.ber(r, t, i), !0
                }
                Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "通用语气配置无法获取，策划检查配置捏", ["entity", i.Id], ["timberId", o], ["universalToneId", e])
            }
            r = this.GetFlowText(t.TidTalk);
            o = (this.WaitSecondsRemain = this.GetWaitSeconds(t); this.WaitSecondsRemain + .05);
            this.IsWaitForDialogueUi = !0;
            i.GetComponent(90).SetDialogueText(r, o; this.RedDotLogic.GetRedDotActive()).finally(() =>
            {
                this.IsWaitForDialogueUi = !1
            })
        }
        return !0
    }
    Ber(i, t, e)
    {
        var o = ExternalSourceSettingById_1.configExternalSourceSettingById.GetConfig(i.ExternalSourceSetting);
        this.zcM(e, t, i.TailTime < 0 ? ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.BubbleAudioEndDelay : i.TailTime);
        const r = this.QcM;
        this.KcM = this.JcM((0, AudioSystem_1.parseAudioEventPath)(o.BubbleEvent),
        {
            ExternalSourceName: o.BubbleSrc,
            ExternalSourceMediaName: PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(i),
            CallbackMask: 8,
            CallbackHandler: (i, t) =>
            {
                this.ZcM(r, i, t)
            }
        })
    }
    ber(i, t, e)
    {
        this.zcM(e, t);
        const o = this.QcM;
        this.KcM = this.JcM((0, AudioSystem_1.parseAudioEventPath)(i.AkEvent),
        {
            CallbackMask: 8,
            CallbackHandler: (i, t) =>
            {
                this.ZcM(o, i, t)
            }
        })
    }
    zcM(i, t; e = 0)
    {
        this.xer = !0;
        this.WaitSecondsRemain = LOAD_AUDIO_TIME;
        this.QcM += 1;
        this.XcM = i;
        this.Ivo = t;
        this.YcM = e
    }
    ZcM(i, t, e)
    {
        i === this.QcM && 3 === t && (i = e.Duration; this.lei(i + this.YcM; this.XcM; this.Ivo))
    }
    JcM(i, t)
    {
        var e;
        o = this.ActorComp?.Owner;
        return o?.IsValid() ? (e = this.edM(o)) ? AudioSystem_1.AudioSystem.PostEvent(i, e, t) : AudioSystem_1.AudioSystem.PostEvent(i, o, t) : AudioSystem_1.INVALID_AUDIO_EVENT_VALUE
    }
    edM(i)
    {
        i = AudioSystem_1.AudioSystem.GetAkComponent(i);
        if (i?.IsValid()) return i.bEnableOcclusion = this.IsAudioOccludedByScene, i
    }
    MZi(i)
    {
        var t, e, o;
        i && (i.Type === IAction_1.EPostAkEvent.Global ? (t = i.AkEvent, AudioController_1.AudioController.PostEvent(t, void 0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Event", 27, "[NpcFlowLogic][FlowAudio][Global]", ["AkEvent", i?.AkEvent])) : i.Type === IAction_1.EPostAkEvent.Target && (t = i.AkEvent; e = i.EntityId, (o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e)) || Log_1.Log.CheckError() && Log_1.Log.Error("Event", 27, "实体不存在", ["entityId", e]), (o = o.Entity.GetComponent(1)?.Owner)?.IsValid() ? (AudioController_1.AudioController.PostEvent(t, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Event", 27, "[NpcFlowLogic][FlowAudio][Entity]", ["EntityID", e], ["AkEvent", i?.AkEvent])) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 27, "未能获取到该实体对应的有效Actor", ["entityId", e])))
    }
    Tick(i)
    {
        !this.EnableUpdate || this.IsWaitForDialogueUi || (this.WaitSecondsRemain -= i; this.WaitSecondsRemain <= 0 && (this.xer ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 27, "冒泡音频加载超时"); this.ClearAudio(); this.lei(0; this.XcM; this.Ivo)) : this.IsExecuteFlowEnd ? this.IsPause ? this.EnableUpdate = !1 : this.StartFlow() : this.PlayTalk(this.CurrentTalkId + 1)))
    }
    ClearAudio()
    {
        this.xer = !1;
        this.QcM += 1;
        this.KcM !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.KcM, 0,
        {
            TransitionDuration: BREAK_TIME
        }); this.KcM = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE)
    }
}
exports.NpcFlowLogic = NpcFlowLogic;
//# sourceMappingURL=NpcFlowLogic.js.map

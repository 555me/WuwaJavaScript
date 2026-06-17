"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerDialogLogic = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    PlotAudioById_1 = require("../../../../../Core/Define/ConfigQuery/PlotAudioById"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    PlotAudioModel_1 = require("../../../Plot/PlotAudioModel"),
    PlotDefine_1 = require("../../../Plot/PlotDefine"),
    SequenceDefine_1 = require("../../../Plot/Sequence/SequenceDefine");
class GuessJokerDialogLogic {
    constructor() {
        this.Pe = void 0, this.vZ1 = void 0, this.lZi = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.blg =
            ResourceSystem_1.ResourceSystem.InvalidId, this.HDe = void 0, this.Kjg = 0
    }
    InitData(e) {
        this.Pe = e
    }
    PlayDialog(e, i) {
        if (this.Pe) {
            const u = ++this.Kjg;
            this.vZ1 = e, this.HDe = i;
            var s = this.QOg(),
                o = e.TidTalk;
            this.Pe.GetDialogText && (r = this.Pe.GetDialogText(s)) && r.ShowTextNew(o);
            let t = !1;
            this.Pe.OnDialogStart ? this.Pe.OnDialogStart(s, o, () => {
                u === this.Kjg && (t ? this.XOg() : t = !0)
            }) : this.Pe.GetDialogItem && (r = this.Pe.GetDialogItem(s)) && (r.SetUIActive(!0), t = !0);
            var o = e.WhoId === PlotDefine_1.PLOT_SELF_SPEAKER_ID || e.WhoId === PlotDefine_1
                .PLOT_MESSAGE_SELF_SPEAKER_ID,
                s = (o || this.KOg(e), e.TidTalk),
                r = PlotAudioById_1.configPlotAudioById.GetConfig(s);
            r ? (o = PlotAudioModel_1.PlotAudioModel.GetExternalSourcesMediaName(r), this.lZi = AudioSystem_1
                .AudioSystem.PostEvent(PlotDefine_1.PLOT_REVIEW_LOG_AUDIO_EVENT, void 0, {
                    ExternalSourceName: PlotDefine_1.PLOT_REVIEW_LOG_EXTERNAL_SOURCE_NAME,
                    ExternalSourceMediaName: o,
                    CallbackMask: 1,
                    CallbackHandler: (e, i) => {
                        u === this.Kjg && 0 === e && (t ? this.XOg() : t = !0)
                    }
                })) : this.XOg()
        } else Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "GuessJokerDialogLogic未初始化"), i?.()
    }
    XOg() {
        var e, i;
        this.Pe && this.vZ1 ? (i = this.QOg(), e = () => {
            this.HDe?.(), this.HDe = void 0
        }, this.Pe.OnDialogEnd ? this.Pe.OnDialogEnd(i, e) : (this.Pe.GetDialogItem && (i = this.Pe
            .GetDialogItem(i)) && i.SetUIActive(!1), e())) : (this.HDe?.(), this.HDe = void 0)
    }
    QOg() {
        return this.vZ1 && (this.vZ1.WhoId === PlotDefine_1.PLOT_SELF_SPEAKER_ID || this.vZ1.WhoId === PlotDefine_1
            .PLOT_MESSAGE_SELF_SPEAKER_ID) ? 0 : 1
    }
    KOg(t) {
        if (t.PlayVoice && t.TidTalk && !StringUtils_1.StringUtils.IsEmpty(t.TidTalk) && !t.NoMouthAnim &&
            "Talk" === t.Type && "InnerVoice" !== t.Style?.Type) {
            const s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.EntityId;
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(s);
            if (e && e.Entity) {
                const o = e.Entity.GetComponent(191)
                    ?.MainAnimInstance;
                if (o) {
                    e = PlotAudioById_1.configPlotAudioById.GetConfig(t.TidTalk);
                    if (e && e.GenLipSync) {
                        this.blg !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem
                            .CancelAsyncLoad(this.blg), this.blg = ResourceSystem_1.ResourceSystem.InvalidId);
                        const r = PlotAudioModel_1.PlotAudioModel.GetAudioMouthAnimName(e);
                        this.blg = ResourceSystem_1.ResourceSystem.LoadAsync(r, UE.AnimSequence, e => {
                            var i;
                            this.blg = ResourceSystem_1.ResourceSystem.InvalidId, e?.IsValid() && (o
                                    .StopSlotAnimation(0, SequenceDefine_1.ABP_Mouth_Slot_Name), e = o
                                    .PlaySlotAnimationAsDynamicMontage(e, SequenceDefine_1
                                        .ABP_Mouth_Slot_Name, 0, 0, 1, 1, -1, 0, !1), (i = ModelManager_1
                                        .ModelManager.CreatureModel.GetEntityByPbDataId(s))
                                    ?.Entity && (i.Entity.GetComponent(203)
                                        ?.ExpressionController)
                                    ?.ChangeFaceForMouthMontage(e), Log_1.Log.CheckDebug()) && Log_1.Log
                                .Debug("GuessJokerCard", 78, "GuessJoker播放嘴型动画", ["TidTalk", t.TidTalk], [
                                    "entityId", s
                                ], ["assetPath", r])
                        })
                    }
                }
            }
        }
    }
    Clear() {
        this.Kjg++, AudioSystem_1.AudioSystem.ExecuteAction(this.lZi, 0, {
                TransitionDuration: 0
            }), this.blg !== ResourceSystem_1.ResourceSystem.InvalidId && ResourceSystem_1.ResourceSystem
            .CancelAsyncLoad(this.blg);
        var e = this.QOg();
        this.Pe?.OnCancelDialogStartAnim?.(e), this.blg = ResourceSystem_1.ResourceSystem.InvalidId, this.lZi =
            AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.vZ1 = void 0, this.HDe?.(), this.HDe = void 0
    }
}
exports.GuessJokerDialogLogic = GuessJokerDialogLogic;
//# sourceMappingURL=GuessJokerDialogLogic.js.map

"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MusicSubtitleView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    UiLayerType_1 = require("../../../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    HIDE_TRANSLATION_LABEL = "{KeepOrigin}",
    AUDIO_SYNC_TIME = 1e3,
    LAG_TIME = 100;
class SubtitleConfigProxy {
    constructor() {
        this.StartTime = 0, this.EndTime = 0, this.OriginSubtitleId = "", this.TranslationSubtitleId = "", this.HideTranslationSubtitle = !1
    }
}
class MusicSubtitleView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.gdg = [], this.EFc = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.Cce = 0, this.Cdg = void 0, this.pdg = 0, this.sye = !1, this.Bln = void 0, this.vdg = !1, this.ydg = () => {
            var i = UiManager_1.UiManager.GetViewByName("VideoView");
            !this.vdg && i && (i = i.GetRootItem(), this.GetOriginalItem().SetUIParent(i), this.vdg = !0)
        }, this.Sdg = i => {
            this.vdg && (this.GetOriginalItem().SetUIParent(UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Float)), this.vdg = !1), i || (this.EFc !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.EFc, 0), this.EFc = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE), this.CloseMe())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        this.GetText(0).SetUIActive(!1), this.GetText(1).SetUIActive(!1);
        var i = this.OpenParam,
            t = i.MusicSubtitleGroupTag;
        if (this.Bln = (0, AudioSystem_1.parseAudioEventPath)(i.AkEvent), t && this.Bln) {
            i = ConfigManager_1.ConfigManager.MusicSubtitleConfig.GetMusicSubtitle(t);
            if (i) {
                for (const s of i) {
                    var e = new SubtitleConfigProxy;
                    e.StartTime = s.AppearTime * CommonDefine_1.MILLIONSECOND_PER_SECOND, e.EndTime = s.EndTime * CommonDefine_1.MILLIONSECOND_PER_SECOND, e.OriginSubtitleId = PublicUtil_1.PublicUtil.GetConfigIdByTable(5, s.Id), e.TranslationSubtitleId = PublicUtil_1.PublicUtil.GetConfigIdByTable(6, s.Id), e.HideTranslationSubtitle = e.TranslationSubtitleId === HIDE_TRANSLATION_LABEL, this.gdg.push(e)
                }
                this.gdg.sort((i, t) => i.StartTime - t.StartTime)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 26, "[MusicSubtitle] 找不到音乐字幕配置", ["id", t]), this.CloseMe()
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 26, "[MusicSubtitle] 音乐字幕配置错误", ["id", t], ["akEvent", this.Bln]), this.CloseMe()
    }
    OnAfterShow() {
        var i;
        this.ydg(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VideoViewShow, this.ydg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VideoViewHide, this.Sdg), this.EFc === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE ? this.EFc = AudioSystem_1.AudioSystem.PostEvent(this.Bln, void 0, {
            CallbackHandler: (i, t) => {
                0 === i ? (this.EFc = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[MusicSubtitle] 音乐字幕播放结束", ["akEvent", this.Bln]), this.CloseMe()) : 3 === i && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[MusicSubtitle] 音乐字幕播放开始", ["akEvent", this.Bln]), this.sye = !0)
            },
            CallbackMask: 1048585
        }) : void 0 !== (i = AudioSystem_1.AudioSystem.GetSourcePlayPosition(this.EFc)) ? (this.Cce = i, this.sye = !0) : this.EFc = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.EFc !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Audio", 56, "[MusicSubtitle][Game.Action] PostEvent", ["Event", this.Bln]) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 26, "[MusicSubtitle] 音乐字幕播放失败", ["akEvent", this.Bln]), this.CloseMe())
    }
    OnAfterHide() {
        this.vdg && (this.GetOriginalItem().SetUIParent(UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Float)), this.vdg = !1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VideoViewShow, this.ydg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VideoViewHide, this.Sdg), this.sye = !1
    }
    OnTick(i) {
        var t, e;
        this.sye && (this.Cce += i, this.pdg += i, (this.pdg > AUDIO_SYNC_TIME || i > LAG_TIME) && void(this.pdg = 0) !== (i = AudioSystem_1.AudioSystem.GetSourcePlayPosition(this.EFc)) && (this.Cce = i), i = this.GetText(0), t = this.GetText(1), e = this.Mdg(this.Cce), this.Cdg !== e && e && (this.Cdg = e, i.SetUIActive(!0), i.ShowTextNew(e.OriginSubtitleId), e.HideTranslationSubtitle ? t.SetUIActive(!1) : (t.SetUIActive(!0), t.ShowTextNew(e.TranslationSubtitleId)), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 26, "[MusicSubtitle] 显示字幕", ["CurrentTime", this.Cce * CommonDefine_1.SECOND_PER_MILLIONSECOND], ["text", i.GetText()]), !e) && this.Cdg && (i.SetUIActive(!1), t.SetUIActive(!1), this.Cdg = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 26, "[MusicSubtitle] 隐藏字幕", ["CurrentTime", this.Cce * CommonDefine_1.SECOND_PER_MILLIONSECOND])
    }
    Mdg(i) {
        for (const t of this.gdg)
            if (i >= t.StartTime && i < t.EndTime) return t
    }
}
exports.MusicSubtitleView = MusicSubtitleView;
//# sourceMappingURL=MusicSubtitleView.js.map
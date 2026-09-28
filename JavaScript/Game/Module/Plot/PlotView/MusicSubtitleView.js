"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MusicSubtitleView = void 0;
const UE = require("ue");
Application_1 = require("../../../../Core/Application/Application");
Log_1 = require("../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../Common/PublicUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
UiLayerType_1 = require("../../../Ui/Define/UiLayerType");
UiLayer_1 = require("../../../Ui/UiLayer");
UiManager_1 = require("../../../Ui/UiManager");
MusicSubtitleManager_1 = require("../MusicSubtitleManager");
HIDE_ORIGIN_LABEL = "{KeepOrigin}";
AUDIO_SYNC_TIME = 1e3;
LAG_TIME = 100;
class SubtitleConfigProxy
{
    constructor()
    {
        this.StartTime = 0;
        this.EndTime = 0;
        this.OriginSubtitleId = "";
        this.TranslationSubtitleId = "";
        this.HideOrigin = !1
    }
}
class MusicSubtitleView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.Cdg = [];
        this.Cce = 0;
        this.pdg = void 0;
        this.vdg = 0;
        this.sye = !1;
        this.zyt = 0;
        this.Svo = -1;
        this.MIC = !1;
        this.nIS = {
            OnAudioStart: (i, t) =>
            {
                this.Cce = i;
                this.sye = !0;
                this.sIS(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕播放开始", ["akEvent", t], ["StartTime";
this.Svo], ["StartPosition", i])
            },
            OnAudioEnd: i =>
            {
                this.sye = !1, Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 音乐字幕播放结束", ["akEvent", i]);
                this.CloseMe()
            }
        };
        this.Sdg = () =>
        {
            var i = UiManager_1.UiManager.GetViewByName("VideoView");
            !this.MIC && i && (i = i.GetRootItem(); this.GetOriginalItem().SetUIParent(i); this.MIC = !0)
        };
        this.Mdg = i =>
        {
            this.MIC && (this.GetOriginalItem().SetUIParent(UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Float)); this.MIC = !1), i || (MusicSubtitleManager_1.MusicSubtitleManager.Stop(this.zyt); this.CloseMe())
        };
        this.EIC = () =>
        {
            TimerSystem_1.TimerSystem.Next(() =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 应用重新激活");
                this.MIC || this.SeekAudio()
            })
        };
        this.IIC = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitle] 应用将暂停");
            this.MIC || this.ResetAudioStartTime()
        };
        this.SeekAudio = () =>
        {
            var i;
            this.sye && ModelManager_1.ModelManager.SequenceModel.IsPlaying && (i = ModelManager_1.ModelManager.SequenceModel.GetCurrentPlayPosition() * CommonDefine_1.MILLIONSECOND_PER_SECOND - this.Svo, MathUtils_1.MathUtils.IsNearlyEqual(i; this.Cce, 40) || (this.Cce = i, MusicSubtitleManager_1.MusicSubtitleManager.Seek(this.zyt; this.Cce), Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 27, "[MusicSubtitleSync] 同步音频时间", ["CurrentTime";
this.Cce], ["AudioStartTime";
this.Svo])))
        };
        this.ResetAudioStartTime = () =>
        {
            this.sye && ModelManager_1.ModelManager.SequenceModel.IsPlaying && (this.TIC(); this.sIS())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    OnStart()
    {
        this.GetText(0).SetUIActive(!1);
        this.GetText(1).SetUIActive(!1);
        var i = this.OpenParam;
        i = (this.zyt = i.RequestId, MusicSubtitleManager_1.MusicSubtitleManager.GetMusicSubtitleGroupTag(this.zyt));
        if (i)
        {
            var t = ConfigManager_1.ConfigManager.MusicSubtitleConfig.GetMusicSubtitle(i);
            if (t)
            {
                for (const n of t)
                {
                    var e = new SubtitleConfigProxy;
                    s = (e.StartTime = n.AppearTime * CommonDefine_1.MILLIONSECOND_PER_SECOND; e.EndTime = n.EndTime * CommonDefine_1.MILLIONSECOND_PER_SECOND; e.OriginSubtitleId = PublicUtil_1.PublicUtil.GetConfigIdByTable(5, n.Id); e.TranslationSubtitleId = PublicUtil_1.PublicUtil.GetConfigIdByTable(6, n.Id), PublicUtil_1.PublicUtil.GetConfigTextByKey(e.OriginSubtitleId));
                    e.HideOrigin = s.includes(HIDE_ORIGIN_LABEL);
                    this.Cdg.push(e)
                }
                this.Cdg.sort((i, t) => i.StartTime - t.StartTime)
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "[MusicSubtitle] 找不到音乐字幕配置", ["id", i]), MusicSubtitleManager_1.MusicSubtitleManager.Stop(this.zyt);
            this.CloseMe()
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 27, "[MusicSubtitle] 音乐字幕配置错误", ["id", i], ["RequestId";
this.zyt]), MusicSubtitleManager_1.MusicSubtitleManager.Stop(this.zyt);
        this.CloseMe()
    }
    OnAfterShow()
    {
        this.Sdg(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VideoViewShow; this.Sdg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VideoViewHide; this.Mdg), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotSequenceStarted; this.ResetAudioStartTime), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotSequenceEnd; this.SeekAudio), Application_1.Application.AddApplicationHandler(1; this.EIC), Application_1.Application.AddApplicationHandler(0; this.IIC), MusicSubtitleManager_1.MusicSubtitleManager.AttachView(this.zyt; this.nIS) || this.CloseMe()
    }
    OnAfterHide()
    {
        this.MIC && (this.GetOriginalItem().SetUIParent(UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Float)); this.MIC = !1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VideoViewShow; this.Sdg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VideoViewHide; this.Mdg), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequenceStarted; this.ResetAudioStartTime), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequenceEnd; this.SeekAudio), Application_1.Application.RemoveApplicationHandler(1; this.EIC), Application_1.Application.RemoveApplicationHandler(0; this.IIC);
        this.sye = !1, MusicSubtitleManager_1.MusicSubtitleManager.DetachView(this.zyt; this.nIS)
    }
    OnBeforeDestroy()
    {
        MusicSubtitleManager_1.MusicSubtitleManager.DetachView(this.zyt; this.nIS)
    }
    OnTick(i)
    {
        var t, e;
        this.sye && (this.Cce += i; this.vdg += i, (this.vdg > AUDIO_SYNC_TIME || i > LAG_TIME) && (this.vdg = 0; this.TIC()); i = this.GetText(0); t = this.GetText(1); e = this.Edg(this.Cce); this.pdg !== e && e && (this.pdg = e; t.SetUIActive(!0); t.ShowTextNew(e.TranslationSubtitleId), e.HideOrigin ? i.SetUIActive(!1) : (i.SetUIActive(!0); i.ShowTextNew(e.OriginSubtitleId)), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "[MusicSubtitle] 显示字幕", ["CurrentTime";
this.Cce * CommonDefine_1.SECOND_PER_MILLIONSECOND], ["text";
i.GetText()]), !e) && this.pdg && (i.SetUIActive(!1); t.SetUIActive(!1); this.pdg = void 0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "[MusicSubtitle] 隐藏字幕", ["CurrentTime";
this.Cce * CommonDefine_1.SECOND_PER_MILLIONSECOND])
    }
    Edg(i)
    {
        for (const t of this.Cdg)
            if (i >= t.StartTime && i < t.EndTime) return t
    }
    TIC()
    {
        var i;
        this.sye && void 0 !== (i = MusicSubtitleManager_1.MusicSubtitleManager.GetSourcePlayPosition(this.zyt)) && (this.Cce = i, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Plot", 27, "[MusicSubtitle] SyncAudioTimeToSubtitle", ["audioTime", i])
    }
    sIS()
    {
        ModelManager_1.ModelManager.SequenceModel.IsPlaying && (this.Svo = ModelManager_1.ModelManager.SequenceModel.GetCurrentPlayPosition() * CommonDefine_1.MILLIONSECOND_PER_SECOND - this.Cce, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Plot", 27, "[MusicSubtitleSync] 重置音频开始时间", ["AudioStartTime";
this.Svo])
    }
}
exports.MusicSubtitleView = MusicSubtitleView;
//# sourceMappingURL=MusicSubtitleView.js.map

"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUp37View = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem");
Info_1 = require("../../../../../../../Core/Common/Info");
Time_1 = require("../../../../../../../Core/Common/Time");
StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
TimeUtil_1 = require("../../../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiManager_1 = require("../../../../../../Ui/UiManager");
MediaPlayer_1 = require("../../../../../Common/MediaPlayer");
HelpController_1 = require("../../../../../Help/HelpController");
LogReportController_1 = require("../../../../../LogReport/LogReportController");
LogReportDefine_1 = require("../../../../../LogReport/LogReportDefine");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityController_1 = require("../../../../ActivityController");
ActivitySubViewBase_1 = require("../../../../View/SubView/ActivitySubViewBase");
TotalTopUpData_1 = require("../../TotalTopUpData");
TotalTopUpDefine_1 = require("../../TotalTopUpDefine");
TotalTopUp37RewardListPanel_1 = require("./TotalTopUp37RewardListPanel");
TotalTopUp37VideoFullScreenView_1 = require("./TotalTopUp37VideoFullScreenView");
HELP_ID = 516;
PROGRESS_SCORE_FORMAT = "<size=64>{0}/</size>{1}";
VIDEO_NAME = "TotalTopUp37View";
VIDEO_MATERIAL_ID = "M_VideoTextureMat_TextureClip";
SWITCH_SEQUENCE_NAME = "Switch";
ROTATION_SWITCH_INTERVAL = .3;
VIDEO_VOLUME_STATE_GROUP = "ui_video_volume";
VIDEO_VOLUME_MUTE = "mute";
VIDEO_VOLUME_NORMAL = "normal";
VIDEO_VOLUME_NONE = "none";
class TotalTopUp37View extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.SQS = void 0;
        this.MQS = 0;
        this.EQS = 0;
        this.IQS = 0;
        this.RwM = 0;
        this.TQS = 0;
        this.RQS = !1;
        this.wQS = [];
        this.LQS = void 0;
        this.PQS = !1;
        this.bQS = "";
        this.DQS = "";
        this.FR1 = 0;
        this.SuM = !1;
        this.nJa = (i, t) =>
        {
            i === SWITCH_SEQUENCE_NAME && t === SWITCH_SEQUENCE_NAME && this.AQS(this.IQS)
        };
        this.UQS = i =>
        {
            TotalTopUpDefine_1.TotalTopUpUtil.Debug("[音频]视频循环重置音乐");
            this.MuM()
        };
        this.hGv = () =>
        {
            this.BQS(this.xQS(this.EQS - 1))
        };
        this._Gv = () =>
        {
            this.BQS(this.xQS(this.EQS + 1))
        };
        this.kQS = () =>
        {
            var i;
            this.bQS.length <= 0 || (this.gPM(); this.RQS = !1; this.EuM(VIDEO_VOLUME_NORMAL, "进全屏"); this.SuM || (this.SuM = !0; this.vQS(this.IuM()); this.Ysi()), (i = new TotalTopUp37VideoFullScreenView_1.TotalTopUp37VideoFullScreenParam).ResourcePath = this.bQS; i.OnClose = this.GQS, UiManager_1.UiManager.OpenView("TotalTopUp37VideoFullScreenView", i))
        };
        this.OQS = () =>
        {
            var i = this.qQS();
            this.EQS < 0 || this.EQS >= i.length || this.ActivityBaseData.PageViewModel.GetRewardViewModel(i[this.EQS].Id)?.PreviewReward()
        };
        this.GQS = () =>
        {
            this.EuM(VIDEO_VOLUME_MUTE, "全屏回页签常态");
            this.TQS = 0;
            this.RQS = !0
        };
        this.fFo = () =>
        {
            HelpController_1.HelpController.OpenHelpById(HELP_ID)
        };
        this.FQS = () =>
        {
            var i = this.ActivityBaseData;
            i = 0 < i.PageViewModel.RewardViewModels.length ? i.PageViewModel.RewardViewModels[0] : void 0;
            i && (1 === i.State ? i.Claim() : i.PreviewReward())
        };
        this.NQS = () =>
        {
            ActivityController_1.ActivityController.JumpAndLogByCallback(this.ActivityBaseData, () =>
            {
                this.ActivityBaseData.PageViewModel.GotoStore()
            })
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIText], [3, UE.UIButtonComponent], [4, UE.UIButtonComponent], [5, UE.UIButtonComponent], [7, UE.UIItem], [8, UE.UIText], [12, UE.UIItem], [13, UE.UIItem], [9, UE.UIButtonComponent], [10, UE.UIItem], [11, UE.UIItem], [14, UE.UIItem], [15, UE.UIText], [16, UE.UISprite], [17, UE.UIButtonComponent], [18, UE.UITexture], [19, UE.UIItem], [20, UE.UITexture], [21, UE.UIItem], [22, UE.UIItem], [23, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this.fFo], [9;
this.FQS], [17;
this.NQS], [5;
this.hGv], [4;
this._Gv], [3;
this.OQS], [23;
this.kQS]]
    }
    async OnBeforeStartAsync()
    {
        var i = this.GetItem(12)?.GetOwner();
        this.SQS = new TotalTopUp37RewardListPanel_1.TotalTopUp37RewardListPanel, await this.SQS.CreateByActorAsync(i);
        this.SQS.SetUiActive(!0);
        this.GetItem(10)?.SetUIActive(!1);
        this.RootActor?.OnSequencePlayEvent.Bind(this.nJa)
    }
    async OnBeforeShowSelfAsync()
    {
        this.SuM = !1;
        this.EuM(VIDEO_VOLUME_MUTE, "进页签常态")
    }
    async OnBeforeHideSelfAsync()
    {
        this.EuM(VIDEO_VOLUME_MUTE, "离开页签");
        this.yQS()
    }
    OnBeforeHide()
    {
        this.EuM(VIDEO_VOLUME_MUTE, "切走活动页暂停视频与音乐");
        this.LQS?.PauseVideo(VIDEO_NAME);
        this.Jsi()
    }
    OnBeforeShow()
    {
        this.LQS?.ResumeVideo(VIDEO_NAME);
        this.SuM && this.Ysi()
    }
    OnStart()
    {
        this.MQS = this.GetSprite(16)?.GetWidth() ?? 0;
        var i = this.ActivityBaseData;
        this.bl(i);
        this.NRm(i.PageViewModel)
    }
    OnRefreshView()
    {
        TotalTopUpDefine_1.TotalTopUpUtil.Debug("TotalTopUp37View刷新");
        var i = this.ActivityBaseData;
        this.bl(i)
    }
    OnTimer(i)
    {
        var t;
        e = this.ActivityBaseData;
        e && (t = TimeUtil_1.TimeUtil.GetServerTime(); e = e.EndOpenTime - t; this.u3e(e); this.VQS(i))
    }
    bl(i)
    {
        i = i.PageViewModel;
        this.SQS?.Refresh(i);
        this.HQS();
        this.jQS(i);
        this.Nqe(i)
    }
    HQS()
    {
        var i = this.qQS();
        0 <= this.EQS && this.EQS < i.length && this.SQS?.MarkPreview(i[this.EQS].Id)
    }
    jQS(i)
    {
        var i = 0 < i.RewardViewModels.length ? i.RewardViewModels[0] : void 0;
        t = 1 === i?.State;
        i = 2 === i?.State;
        this.GetItem(10)?.SetUIActive(t);
        this.GetItem(11)?.SetUIActive(i);
        this.GetItem(22)?.SetUIActive(t)
    }
    Nqe(i)
    {
        TotalTopUpDefine_1.TotalTopUpUtil.Debug("TotalTopUp37View进度刷新", ["CurrentScore", i.CurrentScore], ["NextScore", i.NextScore], ["ProgressPercent", i.ProgressPercent]);
        this.GetText(15)?.SetText(StringUtils_1.StringUtils.Format(PROGRESS_SCORE_FORMAT, "" + i.CurrentScore, "" + i.NextScore));
        this.GetSprite(16)?.SetWidth(this.MQS * i.ProgressPercent);
        i = 1 <= i.ProgressPercent;
        this.GetItem(21)?.SetUIActive(i);
        this.GetItem(13)?.SetUIActive(!i);
        this.GetItem(14)?.SetUIActive(!i)
    }
    u3e(i)
    {
        i = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(i);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "TotalTopUp_1001", i.CountDownText ?? "")
    }
    NRm(i)
    {
        i = i.RotationList;
        i.length <= 0 ? (this.RQS = !1; this.$QS(!1)) : (this.$QS(!0); this.WQS(i.length); this.RQS = !0; this.AQS(0))
    }
    WQS(t)
    {
        this.wQS.length = 0;
        var e = this.GetItem(7);
        if (e)
        {
            var s = e.GetParentAsUIItem();
            h = e.GetOwner();
            for (let i = 0; i < t; i++)
            {
                var r = 0 === i ? e : this.KQS(h, s);
                r && (r = r.GetAttachUIChildren().Get(0); this.wQS.push(r))
            }
        }
    }
    KQS(i, t)
    {
        if (i) return LguiUtil_1.LguiUtil.DuplicateActor(i, t)?.GetComponentByClass(UE.UIItem.StaticClass())
    }
    QQS(t)
    {
        for (let i = 0; i < this.wQS.length; i++) this.wQS[i]?.SetUIActive(i === t)
    }
    VQS(i)
    {
        var t;
        e = this.qQS();
        !this.RQS || e.length <= 1 || this.EQS < 0 || this.EQS >= e.length || (t = e[this.EQS]; this.TQS += i; this.TQS >= t.ShowDuration * TimeUtil_1.TimeUtil.InverseMillisecond && (i = (this.EQS + 1) % e.length; this.BQS(i)))
    }
    BQS(i)
    {
        var t;
        e = Time_1.Time.NowSeconds;
        e < this.RwM || (t = this.qQS(), i < 0) || i >= t.length || (this.RwM = e + ROTATION_SWITCH_INTERVAL; this.TQS = 0; this.IQS = i; this.PlaySubViewSequence(SWITCH_SEQUENCE_NAME))
    }
    AQS(i)
    {
        var t = this.qQS();
        i < 0 || i >= t.length || (this.EQS = i; this.TQS = 0; this.XQS(t[i]))
    }
    XQS(i)
    {
        this.DQS = i.MusicName ?? "";
        this.YQS(i.PreviewType, i.ResourcePath);
        this.SQS?.MarkPreview(i.Id);
        this.QQS(this.EQS);
        this.zQS();
        this.JQS(i.PreviewName);
        this.ZQS(i.Id)
    }
    YQS(i, t)
    {
        switch (TotalTopUpDefine_1.TotalTopUpUtil.Debug("TotalTopUp37View轮播切页", ["Index";
this.EQS], ["PreviewType", i], ["ResourcePath", t]), i)
        {
            case 1:
                this.eXS(t);
                break;
            case 2:
                this.tXS(t)
        }
    }
    eXS(i)
    {
        this.iXS();
        this.yQS();
        this.bQS = "";
        this.SetButtonUiActive(3, !1);
        this.SetButtonUiActive(23, !1);
        this.GetItem(19)?.SetUIActive(!1);
        var t = this.GetTexture(18);
        t?.SetUIActive(0 < i.length), 0 < i.length && this.SetTextureByPath(i, t)
    }
    tXS(i)
    {
        this.GetTexture(18)?.SetUIActive(!1);
        var t = 0 < i.length;
        this.bQS = i;
        this.GetItem(19)?.SetUIActive(t);
        this.SetButtonUiActive(23, t);
        this.SetButtonUiActive(3, t), t && (this.LQS = this.LQS ?? new MediaPlayer_1.MediaPlayer(this.GetTexture(20)); this.LQS.BindCallbackOnVideoEnd(this.UQS); 2 === Info_1.Info.PlatformType ? this.CQS().then(() =>
        {
            this.LQS?.PlayVideo(VIDEO_NAME, i, !0)
        }) : this.LQS.PlayVideo(VIDEO_NAME, i, !0); this.MuM())
    }
    MuM()
    {
        var i;
        this.yQS();
        this.DQS.length <= 0 || (this.FR1 = AudioSystem_1.AudioSystem.PostEvent(this.DQS), AudioSystem_1.AudioSystem.ExecuteAction(this.FR1, 1,
        {
            TransitionDuration: 0
        }); i = this.IuM(), TotalTopUpDefine_1.TotalTopUpUtil.Debug("[音频]主页音乐起播并同步", ["MusicName";
this.DQS], ["VideoPositionMs", i], ["MusicResumed";
this.SuM]); this.vQS(i); this.SuM && AudioSystem_1.AudioSystem.ExecuteAction(this.FR1, 2,
        {
            TransitionDuration: 0
        }))
    }
    EuM(i, t)
    {
        TotalTopUpDefine_1.TotalTopUpUtil.Debug("[音频]TotalTopUp37View视频音量切换", ["State", i], ["Reason", t]), AudioSystem_1.AudioSystem.SetState(VIDEO_VOLUME_STATE_GROUP, i)
    }
    IuM()
    {
        var i = this.LQS?.GetPlayTime();
        return i ? UE.KismetMathLibrary.GetTotalMilliseconds(i) : 0
    }
    vQS(i)
    {
        this.DQS.length <= 0 || 0 === this.FR1 || AudioSystem_1.AudioSystem.SeekOnEvent(this.DQS, i,
        {
            Handle: this.FR1
        })
    }
    yQS()
    {
        0 !== this.FR1 && (TotalTopUpDefine_1.TotalTopUpUtil.Debug("[音频]主页音乐停止", ["MusicHandle";
this.FR1]), AudioSystem_1.AudioSystem.ExecuteAction(this.FR1, 0,
        {
            TransitionDuration: 0
        }); this.FR1 = 0)
    }
    Jsi()
    {
        0 !== this.FR1 && (TotalTopUpDefine_1.TotalTopUpUtil.Debug("[音频]主页音乐暂停", ["MusicHandle";
this.FR1]), AudioSystem_1.AudioSystem.ExecuteAction(this.FR1, 1,
        {
            TransitionDuration: 0
        }))
    }
    Ysi()
    {
        0 !== this.FR1 && (TotalTopUpDefine_1.TotalTopUpUtil.Debug("[音频]主页音乐恢复", ["MusicHandle";
this.FR1]), AudioSystem_1.AudioSystem.ExecuteAction(this.FR1, 2,
        {
            TransitionDuration: 0
        }))
    }
    async CQS()
    {
        var i;
        this.PQS || (this.PQS = !0; i = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(VIDEO_MATERIAL_ID), await this.SetTextureCustomMaterialAsync(i ?? ""; this.GetTexture(20)))
    }
    iXS()
    {
        this.LQS?.StopVideo(VIDEO_NAME)
    }
    JQS(i)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i)
    }
    ZQS(i)
    {
        i = this.ActivityBaseData.PageViewModel.GetRewardScore(i);
        this.GetText(8)?.SetText("" + i)
    }
    zQS()
    {
        var i = 1 < this.qQS().length;
        this.SetButtonUiActive(5, i);
        this.SetButtonUiActive(4, i)
    }
    $QS(i)
    {
        this.SetButtonUiActive(5, i);
        this.SetButtonUiActive(4, i)
    }
    qQS()
    {
        return this.ActivityBaseData.PageViewModel.RotationList
    }
    xQS(i)
    {
        var t = this.qQS().length;
        return t <= 0 ? 0 : (i % t + t) % t
    }
    gPM()
    {
        var i, t;
        e = this.ActivityBaseData;
        e instanceof TotalTopUpData_1.TotalTopUpData && (i = e.PageViewModel?.RotationList?.[this.EQS]) && ((t = new LogReportDefine_1.TotalTopUpVideoOpenLogData).i_activity_id = e.Id; t.i_reward_id = i.Id, LogReportController_1.LogReportController.LogReport(t))
    }
    OnBeforeDestroy()
    {
        this.EuM(VIDEO_VOLUME_NONE, "销毁兜底");
        this.yQS();
        this.LQS?.Clear();
        this.LQS = void 0
    }
}
exports.TotalTopUp37View = TotalTopUp37View;
//# sourceMappingURL=TotalTopUp37View.js.map

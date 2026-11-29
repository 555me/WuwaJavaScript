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
        this.XTM = void 0;
        this.YTM = 0;
        this.zTM = 0;
        this.JTM = 0;
        this.b_E = 0;
        this.ZTM = 0;
        this.eRM = !1;
        this.tRM = [];
        this.iRM = void 0;
        this.rRM = !1;
        this.oRM = "";
        this.nRM = "";
        this.FR1 = 0;
        this.g5M = !1;
        this.nJa = (i, t) =>
        {
            i === SWITCH_SEQUENCE_NAME && t === SWITCH_SEQUENCE_NAME && this.sRM(this.JTM)
        };
        this.aRM = i =>
        {
            TotalTopUpDefine_1.TotalTopUpUtil.Debug("[音频]视频循环重置音乐");
            this.f5M()
        };
        this.hGv = () =>
        {
            this.hRM(this.lRM(this.zTM - 1))
        };
        this._Gv = () =>
        {
            this.hRM(this.lRM(this.zTM + 1))
        };
        this._RM = () =>
        {
            var i;
            this.oRM.length <= 0 || (this.CCE(); this.eRM = !1; this.C5M(VIDEO_VOLUME_NORMAL, "进全屏"); this.g5M || (this.g5M = !0; this.KTM(this.p5M()); this.Ysi()), (i = new TotalTopUp37VideoFullScreenView_1.TotalTopUp37VideoFullScreenParam).ResourcePath = this.oRM; i.OnClose = this.uRM, UiManager_1.UiManager.OpenView("TotalTopUp37VideoFullScreenView", i))
        };
        this.cRM = () =>
        {
            var i = this.dRM();
            this.zTM < 0 || this.zTM >= i.length || this.ActivityBaseData.PageViewModel.GetRewardViewModel(i[this.zTM].Id)?.PreviewReward()
        };
        this.uRM = () =>
        {
            this.C5M(VIDEO_VOLUME_MUTE, "全屏回页签常态");
            this.ZTM = 0;
            this.eRM = !0
        };
        this.fFo = () =>
        {
            HelpController_1.HelpController.OpenHelpById(HELP_ID)
        };
        this.mRM = () =>
        {
            var i = this.ActivityBaseData;
            i = 0 < i.PageViewModel.RewardViewModels.length ? i.PageViewModel.RewardViewModels[0] : void 0;
            i && (1 === i.State ? i.Claim() : i.PreviewReward())
        };
        this.gRM = () =>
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
this.mRM], [17;
this.gRM], [5;
this.hGv], [4;
this._Gv], [3;
this.cRM], [23;
this._RM]]
    }
    async OnBeforeStartAsync()
    {
        var i = this.GetItem(12)?.GetOwner();
        this.XTM = new TotalTopUp37RewardListPanel_1.TotalTopUp37RewardListPanel, await this.XTM.CreateByActorAsync(i);
        this.XTM.SetUiActive(!0);
        this.GetItem(10)?.SetUIActive(!1);
        this.RootActor?.OnSequencePlayEvent.Bind(this.nJa)
    }
    async OnBeforeShowSelfAsync()
    {
        this.g5M = !1;
        this.C5M(VIDEO_VOLUME_MUTE, "进页签常态")
    }
    async OnBeforeHideSelfAsync()
    {
        this.C5M(VIDEO_VOLUME_MUTE, "离开页签");
        this.QTM()
    }
    OnBeforeHide()
    {
        this.C5M(VIDEO_VOLUME_MUTE, "切走活动页暂停视频与音乐");
        this.iRM?.PauseVideo(VIDEO_NAME);
        this.Jsi()
    }
    OnBeforeShow()
    {
        this.iRM?.ResumeVideo(VIDEO_NAME);
        this.g5M && this.Ysi()
    }
    OnStart()
    {
        this.YTM = this.GetSprite(16)?.GetWidth() ?? 0;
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
        e && (t = TimeUtil_1.TimeUtil.GetServerTime(); e = e.EndOpenTime - t; this.u3e(e); this.wiS(i))
    }
    bl(i)
    {
        i = i.PageViewModel;
        this.XTM?.Refresh(i);
        this.fRM();
        this.CRM(i);
        this.Nqe(i)
    }
    fRM()
    {
        var i = this.dRM();
        0 <= this.zTM && this.zTM < i.length && this.XTM?.MarkPreview(i[this.zTM].Id)
    }
    CRM(i)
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
        this.GetSprite(16)?.SetWidth(this.YTM * i.ProgressPercent);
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
        i.length <= 0 ? (this.eRM = !1; this.pRM(!1)) : (this.pRM(!0); this.vRM(i.length); this.eRM = !0; this.sRM(0))
    }
    vRM(t)
    {
        this.tRM.length = 0;
        var e = this.GetItem(7);
        if (e)
        {
            var s = e.GetParentAsUIItem();
            h = e.GetOwner();
            for (let i = 0; i < t; i++)
            {
                var r = 0 === i ? e : this.yRM(h, s);
                r && (r = r.GetAttachUIChildren().Get(0); this.tRM.push(r))
            }
        }
    }
    yRM(i, t)
    {
        if (i) return LguiUtil_1.LguiUtil.DuplicateActor(i, t)?.GetComponentByClass(UE.UIItem.StaticClass())
    }
    SRM(t)
    {
        for (let i = 0; i < this.tRM.length; i++) this.tRM[i]?.SetUIActive(i === t)
    }
    wiS(i)
    {
        var t;
        e = this.dRM();
        !this.eRM || e.length <= 1 || this.zTM < 0 || this.zTM >= e.length || (t = e[this.zTM]; this.ZTM += i; this.ZTM >= t.ShowDuration * TimeUtil_1.TimeUtil.InverseMillisecond && (i = (this.zTM + 1) % e.length; this.hRM(i)))
    }
    hRM(i)
    {
        var t;
        e = Time_1.Time.NowSeconds;
        e < this.b_E || (t = this.dRM(), i < 0) || i >= t.length || (this.b_E = e + ROTATION_SWITCH_INTERVAL; this.ZTM = 0; this.JTM = i; this.PlaySubViewSequence(SWITCH_SEQUENCE_NAME))
    }
    sRM(i)
    {
        var t = this.dRM();
        i < 0 || i >= t.length || (this.zTM = i; this.ZTM = 0; this.MRM(t[i]))
    }
    MRM(i)
    {
        this.nRM = i.MusicName ?? "";
        this.ERM(i.PreviewType, i.ResourcePath);
        this.XTM?.MarkPreview(i.Id);
        this.SRM(this.zTM);
        this.IRM();
        this.TRM(i.PreviewName);
        this.RRM(i.Id)
    }
    ERM(i, t)
    {
        switch (TotalTopUpDefine_1.TotalTopUpUtil.Debug("TotalTopUp37View轮播切页", ["Index";
this.zTM], ["PreviewType", i], ["ResourcePath", t]), i)
        {
            case 1:
                this.wRM(t);
                break;
            case 2:
                this.LRM(t)
        }
    }
    wRM(i)
    {
        this.PRM();
        this.QTM();
        this.oRM = "";
        this.SetButtonUiActive(3, !1);
        this.SetButtonUiActive(23, !1);
        this.GetItem(19)?.SetUIActive(!1);
        var t = this.GetTexture(18);
        t?.SetUIActive(0 < i.length), 0 < i.length && this.SetTextureByPath(i, t)
    }
    LRM(i)
    {
        this.GetTexture(18)?.SetUIActive(!1);
        var t = 0 < i.length;
        this.oRM = i;
        this.GetItem(19)?.SetUIActive(t);
        this.SetButtonUiActive(23, t);
        this.SetButtonUiActive(3, t), t && (this.iRM = this.iRM ?? new MediaPlayer_1.MediaPlayer(this.GetTexture(20)); this.iRM.BindCallbackOnVideoEnd(this.aRM); 2 === Info_1.Info.PlatformType ? this.$TM().then(() =>
        {
            this.iRM?.PlayVideo(VIDEO_NAME, i, !0)
        }) : this.iRM.PlayVideo(VIDEO_NAME, i, !0); this.f5M())
    }
    f5M()
    {
        var i;
        this.QTM();
        this.nRM.length <= 0 || (this.FR1 = AudioSystem_1.AudioSystem.PostEvent(this.nRM), AudioSystem_1.AudioSystem.ExecuteAction(this.FR1, 1,
        {
            TransitionDuration: 0
        }); i = this.p5M(), TotalTopUpDefine_1.TotalTopUpUtil.Debug("[音频]主页音乐起播并同步", ["MusicName";
this.nRM], ["VideoPositionMs", i], ["MusicResumed";
this.g5M]); this.KTM(i); this.g5M && AudioSystem_1.AudioSystem.ExecuteAction(this.FR1, 2,
        {
            TransitionDuration: 0
        }))
    }
    C5M(i, t)
    {
        TotalTopUpDefine_1.TotalTopUpUtil.Debug("[音频]TotalTopUp37View视频音量切换", ["State", i], ["Reason", t]), AudioSystem_1.AudioSystem.SetState(VIDEO_VOLUME_STATE_GROUP, i)
    }
    p5M()
    {
        var i = this.iRM?.GetPlayTime();
        return i ? UE.KismetMathLibrary.GetTotalMilliseconds(i) : 0
    }
    KTM(i)
    {
        this.nRM.length <= 0 || 0 === this.FR1 || AudioSystem_1.AudioSystem.SeekOnEvent(this.nRM, i,
        {
            Handle: this.FR1
        })
    }
    QTM()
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
    async $TM()
    {
        var i;
        this.rRM || (this.rRM = !0; i = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(VIDEO_MATERIAL_ID), await this.SetTextureCustomMaterialAsync(i ?? ""; this.GetTexture(20)))
    }
    PRM()
    {
        this.iRM?.StopVideo(VIDEO_NAME)
    }
    TRM(i)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i)
    }
    RRM(i)
    {
        i = this.ActivityBaseData.PageViewModel.GetRewardScore(i);
        this.GetText(8)?.SetText("" + i)
    }
    IRM()
    {
        var i = 1 < this.dRM().length;
        this.SetButtonUiActive(5, i);
        this.SetButtonUiActive(4, i)
    }
    pRM(i)
    {
        this.SetButtonUiActive(5, i);
        this.SetButtonUiActive(4, i)
    }
    dRM()
    {
        return this.ActivityBaseData.PageViewModel.RotationList
    }
    lRM(i)
    {
        var t = this.dRM().length;
        return t <= 0 ? 0 : (i % t + t) % t
    }
    CCE()
    {
        var i, t;
        e = this.ActivityBaseData;
        e instanceof TotalTopUpData_1.TotalTopUpData && (i = e.PageViewModel?.RotationList?.[this.zTM]) && ((t = new LogReportDefine_1.TotalTopUpVideoOpenLogData).i_activity_id = e.Id; t.i_reward_id = i.Id, LogReportController_1.LogReportController.LogReport(t))
    }
    OnBeforeDestroy()
    {
        this.C5M(VIDEO_VOLUME_NONE, "销毁兜底");
        this.QTM();
        this.iRM?.Clear();
        this.iRM = void 0
    }
}
exports.TotalTopUp37View = TotalTopUp37View;
//# sourceMappingURL=TotalTopUp37View.js.map

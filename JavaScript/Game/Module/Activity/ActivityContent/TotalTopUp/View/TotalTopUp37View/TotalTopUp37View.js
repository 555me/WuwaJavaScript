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
        this.WuM = void 0;
        this.KuM = 0;
        this.QuM = 0;
        this.XuM = 0;
        this.i9M = 0;
        this.YuM = 0;
        this.zuM = !1;
        this.JuM = [];
        this.ZuM = void 0;
        this.ecM = !1;
        this.tcM = "";
        this.icM = "";
        this.FR1 = 0;
        this.KPM = !1;
        this.nJa = (i, t) =>
        {
            i === SWITCH_SEQUENCE_NAME && t === SWITCH_SEQUENCE_NAME && this.rcM(this.XuM)
        };
        this.ocM = i =>
        {
            TotalTopUpDefine_1.TotalTopUpUtil.Debug("[音频]视频循环重置音乐");
            this.QPM()
        };
        this.hGv = () =>
        {
            this.ncM(this.scM(this.QuM - 1))
        };
        this._Gv = () =>
        {
            this.ncM(this.scM(this.QuM + 1))
        };
        this.acM = () =>
        {
            var i;
            this.tcM.length <= 0 || (this.cQM(); this.zuM = !1; this.XPM(VIDEO_VOLUME_NORMAL, "进全屏"); this.KPM || (this.KPM = !0; this.juM(this.YPM()); this.Ysi()), (i = new TotalTopUp37VideoFullScreenView_1.TotalTopUp37VideoFullScreenParam).ResourcePath = this.tcM; i.OnClose = this.hcM, UiManager_1.UiManager.OpenView("TotalTopUp37VideoFullScreenView", i))
        };
        this.lcM = () =>
        {
            var i = this._cM();
            this.QuM < 0 || this.QuM >= i.length || this.ActivityBaseData.PageViewModel.GetRewardViewModel(i[this.QuM].Id)?.PreviewReward()
        };
        this.hcM = () =>
        {
            this.XPM(VIDEO_VOLUME_MUTE, "全屏回页签常态");
            this.YuM = 0;
            this.zuM = !0
        };
        this.fFo = () =>
        {
            HelpController_1.HelpController.OpenHelpById(HELP_ID)
        };
        this.ucM = () =>
        {
            var i = this.ActivityBaseData;
            i = 0 < i.PageViewModel.RewardViewModels.length ? i.PageViewModel.RewardViewModels[0] : void 0;
            i && (1 === i.State ? i.Claim() : i.PreviewReward())
        };
        this.ccM = () =>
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
this.ucM], [17;
this.ccM], [5;
this.hGv], [4;
this._Gv], [3;
this.lcM], [23;
this.acM]]
    }
    async OnBeforeStartAsync()
    {
        var i = this.GetItem(12)?.GetOwner();
        this.WuM = new TotalTopUp37RewardListPanel_1.TotalTopUp37RewardListPanel, await this.WuM.CreateByActorAsync(i);
        this.WuM.SetUiActive(!0);
        this.GetItem(10)?.SetUIActive(!1);
        this.RootActor?.OnSequencePlayEvent.Bind(this.nJa)
    }
    async OnBeforeShowSelfAsync()
    {
        this.KPM = !1;
        this.XPM(VIDEO_VOLUME_MUTE, "进页签常态")
    }
    async OnBeforeHideSelfAsync()
    {
        this.XPM(VIDEO_VOLUME_MUTE, "离开页签");
        this.$uM()
    }
    OnBeforeHide()
    {
        this.XPM(VIDEO_VOLUME_MUTE, "切走活动页暂停视频与音乐");
        this.ZuM?.PauseVideo(VIDEO_NAME);
        this.Jsi()
    }
    OnBeforeShow()
    {
        this.ZuM?.ResumeVideo(VIDEO_NAME);
        this.KPM && this.Ysi()
    }
    OnStart()
    {
        this.KuM = this.GetSprite(16)?.GetWidth() ?? 0;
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
        e && (t = TimeUtil_1.TimeUtil.GetServerTime(); e = e.EndOpenTime - t; this.u3e(e); this.dcM(i))
    }
    bl(i)
    {
        i = i.PageViewModel;
        this.WuM?.Refresh(i);
        this.mcM();
        this.gcM(i);
        this.Nqe(i)
    }
    mcM()
    {
        var i = this._cM();
        0 <= this.QuM && this.QuM < i.length && this.WuM?.MarkPreview(i[this.QuM].Id)
    }
    gcM(i)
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
        this.GetSprite(16)?.SetWidth(this.KuM * i.ProgressPercent);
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
        i.length <= 0 ? (this.zuM = !1; this.fcM(!1)) : (this.fcM(!0); this.CcM(i.length); this.zuM = !0; this.rcM(0))
    }
    CcM(t)
    {
        this.JuM.length = 0;
        var e = this.GetItem(7);
        if (e)
        {
            var s = e.GetParentAsUIItem();
            h = e.GetOwner();
            for (let i = 0; i < t; i++)
            {
                var r = 0 === i ? e : this.pcM(h, s);
                r && (r = r.GetAttachUIChildren().Get(0); this.JuM.push(r))
            }
        }
    }
    pcM(i, t)
    {
        if (i) return LguiUtil_1.LguiUtil.DuplicateActor(i, t)?.GetComponentByClass(UE.UIItem.StaticClass())
    }
    vcM(t)
    {
        for (let i = 0; i < this.JuM.length; i++) this.JuM[i]?.SetUIActive(i === t)
    }
    dcM(i)
    {
        var t;
        e = this._cM();
        !this.zuM || e.length <= 1 || this.QuM < 0 || this.QuM >= e.length || (t = e[this.QuM]; this.YuM += i; this.YuM >= t.ShowDuration * TimeUtil_1.TimeUtil.InverseMillisecond && (i = (this.QuM + 1) % e.length; this.ncM(i)))
    }
    ncM(i)
    {
        var t;
        e = Time_1.Time.NowSeconds;
        e < this.i9M || (t = this._cM(), i < 0) || i >= t.length || (this.i9M = e + ROTATION_SWITCH_INTERVAL; this.YuM = 0; this.XuM = i; this.PlaySubViewSequence(SWITCH_SEQUENCE_NAME))
    }
    rcM(i)
    {
        var t = this._cM();
        i < 0 || i >= t.length || (this.QuM = i; this.YuM = 0; this.ycM(t[i]))
    }
    ycM(i)
    {
        this.icM = i.MusicName ?? "";
        this.ScM(i.PreviewType, i.ResourcePath);
        this.WuM?.MarkPreview(i.Id);
        this.vcM(this.QuM);
        this.McM();
        this.EcM(i.PreviewName);
        this.IcM(i.Id)
    }
    ScM(i, t)
    {
        switch (TotalTopUpDefine_1.TotalTopUpUtil.Debug("TotalTopUp37View轮播切页", ["Index";
this.QuM], ["PreviewType", i], ["ResourcePath", t]), i)
        {
            case 1:
                this.TcM(t);
                break;
            case 2:
                this.RcM(t)
        }
    }
    TcM(i)
    {
        this.wcM();
        this.$uM();
        this.tcM = "";
        this.SetButtonUiActive(3, !1);
        this.SetButtonUiActive(23, !1);
        this.GetItem(19)?.SetUIActive(!1);
        var t = this.GetTexture(18);
        t?.SetUIActive(0 < i.length), 0 < i.length && this.SetTextureByPath(i, t)
    }
    RcM(i)
    {
        this.GetTexture(18)?.SetUIActive(!1);
        var t = 0 < i.length;
        this.tcM = i;
        this.GetItem(19)?.SetUIActive(t);
        this.SetButtonUiActive(23, t);
        this.SetButtonUiActive(3, t), t && (this.ZuM = this.ZuM ?? new MediaPlayer_1.MediaPlayer(this.GetTexture(20)); this.ZuM.BindCallbackOnVideoEnd(this.ocM); 2 === Info_1.Info.PlatformType ? this.VuM().then(() =>
        {
            this.ZuM?.PlayVideo(VIDEO_NAME, i, !0)
        }) : this.ZuM.PlayVideo(VIDEO_NAME, i, !0); this.QPM())
    }
    QPM()
    {
        var i;
        this.$uM();
        this.icM.length <= 0 || (this.FR1 = AudioSystem_1.AudioSystem.PostEvent(this.icM), AudioSystem_1.AudioSystem.ExecuteAction(this.FR1, 1,
        {
            TransitionDuration: 0
        }); i = this.YPM(), TotalTopUpDefine_1.TotalTopUpUtil.Debug("[音频]主页音乐起播并同步", ["MusicName";
this.icM], ["VideoPositionMs", i], ["MusicResumed";
this.KPM]); this.juM(i); this.KPM && AudioSystem_1.AudioSystem.ExecuteAction(this.FR1, 2,
        {
            TransitionDuration: 0
        }))
    }
    XPM(i, t)
    {
        TotalTopUpDefine_1.TotalTopUpUtil.Debug("[音频]TotalTopUp37View视频音量切换", ["State", i], ["Reason", t]), AudioSystem_1.AudioSystem.SetState(VIDEO_VOLUME_STATE_GROUP, i)
    }
    YPM()
    {
        var i = this.ZuM?.GetPlayTime();
        return i ? UE.KismetMathLibrary.GetTotalMilliseconds(i) : 0
    }
    juM(i)
    {
        this.icM.length <= 0 || 0 === this.FR1 || AudioSystem_1.AudioSystem.SeekOnEvent(this.icM, i,
        {
            Handle: this.FR1
        })
    }
    $uM()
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
    async VuM()
    {
        var i;
        this.ecM || (this.ecM = !0; i = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(VIDEO_MATERIAL_ID), await this.SetTextureCustomMaterialAsync(i ?? ""; this.GetTexture(20)))
    }
    wcM()
    {
        this.ZuM?.StopVideo(VIDEO_NAME)
    }
    EcM(i)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i)
    }
    IcM(i)
    {
        i = this.ActivityBaseData.PageViewModel.GetRewardScore(i);
        this.GetText(8)?.SetText("" + i)
    }
    McM()
    {
        var i = 1 < this._cM().length;
        this.SetButtonUiActive(5, i);
        this.SetButtonUiActive(4, i)
    }
    fcM(i)
    {
        this.SetButtonUiActive(5, i);
        this.SetButtonUiActive(4, i)
    }
    _cM()
    {
        return this.ActivityBaseData.PageViewModel.RotationList
    }
    scM(i)
    {
        var t = this._cM().length;
        return t <= 0 ? 0 : (i % t + t) % t
    }
    cQM()
    {
        var i, t;
        e = this.ActivityBaseData;
        e instanceof TotalTopUpData_1.TotalTopUpData && (i = e.PageViewModel?.RotationList?.[this.QuM]) && ((t = new LogReportDefine_1.TotalTopUpVideoOpenLogData).i_activity_id = e.Id; t.i_reward_id = i.Id, LogReportController_1.LogReportController.LogReport(t))
    }
    OnBeforeDestroy()
    {
        this.XPM(VIDEO_VOLUME_NONE, "销毁兜底");
        this.$uM();
        this.ZuM?.Clear();
        this.ZuM = void 0
    }
}
exports.TotalTopUp37View = TotalTopUp37View;
//# sourceMappingURL=TotalTopUp37View.js.map

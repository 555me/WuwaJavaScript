"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneMsgPanelViewSmall = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GameSettingsDeviceRender_1 = require("../../../GameSettings/GameSettingsDeviceRender");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
PhoneMsgTipViewA_1 = require("./PhoneMsgTipViewA");
PhoneSystemChatPanel_1 = require("./PhoneSystemChatPanel");
class PhoneMsgPanelViewSmall extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.wlf = void 0;
        this.Mlf = void 0;
        this.Zzf = void 0;
        this.Hea = void 0;
        this.wYS = void 0;
        this.LYS = !1;
        this.PYS = 0;
        this.bYS = void 0;
        this.BYS = "";
        this.u1f = () =>
        {
            this.OYS(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId);
            this.SetSpineByCharmId(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatCharmId)
        };
        this.T3S = e =>
        {
            this.LYS && this.qYS(this.PYS)
        };
        this.Jvt = () =>
        {
            this.CloseMe()
        };
        this.FYS = () =>
        {
            var e;
            i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(this.PYS);
            t = this.GetSpine(4);
            i && t && 0 !== i.SpineAnimTouch.length && (e = Math.floor(MathUtils_1.MathUtils.GetRandomRange(0, i.SpineAnimTouch.length)); i = i.SpineAnimTouch[e]) && (this.NYS(); this.LYS = !0; t.SetAnimation(0, i, !1))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.SpineSkeletonAnimationComponent], [5, UE.UITexture], [6, UE.UIButtonComponent], [7, UE.UIText], [8, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.Jvt], [6;
this.FYS]]
    }
    async OnBeforeStartAsync()
    {
        var e, i;
        ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowInitDone ? (this.wlf = this.OpenParam; this.wlf && this.wlf.ShortMessage ? (this.Mlf = new PhoneSystemChatPanel_1.PhoneSystemChatPanel; this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem); this.Zzf = new PhoneMsgTipViewA_1.PhoneMsgTipViewA; e = [this.Mlf.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.Zzf.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())], await Promise.all(e); this.GetItem(3).SetUIActive(this.wlf.NeedShowTips); this.wlf.NeedShowTips && this.Zzf.OnRefreshByData(this.wlf.ShortMessage); this.GetButton(1)?.RootUIComp.SetUIActive(!1); this.wlf.NeedForceReadAllMsg ? this.Mlf && (this.Mlf.OnMsgReadFinished = () =>
        {
            this.GetButton(1)?.RootUIComp.SetUIActive(!0)
        }) : this.GetButton(1)?.RootUIComp.SetUIActive(!0); e = this.wlf.ShortMessage.Id, (i = await ModelManager_1.ModelManager.PhoneMsgModel.CreateShortMessageDisplayDataByShortMsgId(e)) ? (this.Mlf.RefreshByData(i), (i = new LogReportDefine_1.OnOpenPhoneViewLogEvent).i_open_way = 6; i.i_reason = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i); this.Mlf.LogReport(e, 2); this.wlf.NeedShowTips ? this.tbi("Start_Pop_Small") : this.tbi("Start_Small")) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "PhoneMsgPanelViewSmall打开失败: 没有找到对应的ShortMessageDisplayData"); this.CloseMe())) : this.CloseMe()) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "聊天气泡&背景未初始化完成，不能打开手机通讯大界面。"); this.CloseMe())
    }
    OnStart()
    {}
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.u1f)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.u1f)
    }
    OnBeforeShow()
    {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.TemporaryDisableFrameGeneration("PhoneMsgPanelViewSmall");
        this.u1f()
    }
    SetSpineByCharmId(e)
    {
        this.PYS = e;
        var i;
        t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(e);
        t && ((i = this.GetSpine(4)) && t.SpineAtlas && t.SpineSkeleton ? this.VYS(e, t.SpineAtlas, t.SpineSkeleton, i) : (this.NYS(), (i?.GetOwner()?.GetComponentByClass(UE.UISpineRenderable.StaticClass()))?.SetUIActive(!1)))
    }
    async VYS(e, i, t, s)
    {
        await this.SetSpineAssetByPath(i, t, s), s.IsValid() && ((s.GetOwner()?.GetComponentByClass(UE.UISpineRenderable.StaticClass()))?.SetUIActive(!0), s.AnimationComplete.Clear(), s.AnimationComplete.Add(this.T3S); this.qYS(e))
    }
    qYS(e)
    {
        var i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(e);
        t = this.GetSpine(4);
        i && t?.IsValid() && (this.LYS = !1, i.SpineAnimIdle && t.SetAnimation(0, i.SpineAnimIdle, !0); this.HYS(e))
    }
    HYS(e)
    {
        this.NYS();
        var i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(e);
        !i || i.SpineStandbyTime.length < 2 || (i = 1e3 * MathUtils_1.MathUtils.GetRandomRange(i.SpineStandbyTime[0], i.SpineStandbyTime[1]); this.wYS = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.jYS(e)
        }, i, void 0, "PhoneMsgPanelViewSmallStandby"))
    }
    NYS()
    {
        this.wYS && (TimerSystem_1.GameplayTimerSystem.Remove(this.wYS); this.wYS = void 0)
    }
    jYS(e)
    {
        this.wYS = void 0;
        var i;
        e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(e);
        t = this.GetSpine(4);
        e && t?.IsValid() && 0 !== e.SpineAnimStandby.length && (i = Math.floor(MathUtils_1.MathUtils.GetRandomRange(0, e.SpineAnimStandby.length)); e = e.SpineAnimStandby[i]) && (this.LYS = !0; t.SetAnimation(0, e, !1))
    }
    OYS(e)
    {
        var e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(e);
        i = this.GetTexture(5);
        t = this.GetItem(8);
        e.BgTitle1 && i ? (this.SetTextureByPath(e.BgTitle1, i); this.bYS?.SetActive(!1)) : e.PrefabTitle1 && t && (this.BYS !== e.PrefabTitle1 && (this.bYS?.Destroy(); this.bYS = new UiPanelBase_1.UiPanelBase; this.bYS.CreateThenShowByPathAsync(e.PrefabTitle1, t); this.BYS = e.PrefabTitle1); this.bYS?.SetActive(!0), i) && this.SetTextureByPath(ModelManager_1.ModelManager.PhoneMsgModel.GetEmptyTexturePath(), i), e.TxtTitle1 && this.GetText(7)?.SetColor(UE.Color.FromHex(e.TxtTitle1))
    }
    OnAfterHide()
    {
        GameSettingsDeviceRender_1.GameSettingsDeviceRender.CancelTemporaryDisableFrameGeneration("PhoneMsgPanelViewSmall")
    }
    tbi(e)
    {
        this.Hea?.StopSequenceByKey(e);
        this.Hea?.PlayLevelSequenceByName(e)
    }
    OnBeforeDestroy()
    {
        this.NYS();
        this.GetSpine(4)?.AnimationComplete.Clear();
        this.Hea?.Clear();
        this.Hea = void 0
    }
}
exports.PhoneMsgPanelViewSmall = PhoneMsgPanelViewSmall;
//# sourceMappingURL=PhoneMsgPanelViewSmall.js.map

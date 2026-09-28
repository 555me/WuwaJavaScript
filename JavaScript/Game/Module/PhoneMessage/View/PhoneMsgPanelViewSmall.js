"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneMsgPanelViewSmall = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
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
HotKeyComponentUtil_1 = require("../../UiNavigation/UIComponent/HotKeyComponentUtil");
PhoneMsgTipViewA_1 = require("./PhoneMsgTipViewA");
PhoneSystemChatPanel_1 = require("./PhoneSystemChatPanel");
PhoneSystemCharm_1 = require("./PhoneSystemCharm");
class PhoneMsgPanelViewSmall extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.wlf = void 0;
        this.Mlf = void 0;
        this.Zzf = void 0;
        this.Hea = void 0;
        this.yyM = void 0;
        this.SyM = "";
        this.bYS = void 0;
        this.BYS = "";
        this.tSM = void 0;
        this.u1f = () =>
        {
            this.OYS(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId);
            this.SetSpineByCharmId(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatCharmId)
        };
        this.Jvt = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UITexture], [5, UE.UIText], [6, UE.UIItem], [7, UE.UITexture], [8, UE.UITexture], [9, UE.UIItem]];
        this.BtnBindInfo = [[1;
this.Jvt]]
    }
    async OnBeforeStartAsync()
    {
        var e, t;
        ModelManager_1.ModelManager.PhoneMsgModel.IsChatShowInitDone ? (this.wlf = this.OpenParam; this.wlf && this.wlf.ShortMessage ? (this.Mlf = new PhoneSystemChatPanel_1.PhoneSystemChatPanel; this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem); this.Zzf = new PhoneMsgTipViewA_1.PhoneMsgTipViewA; e = [this.Mlf.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
this.Zzf.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())]; this.Mlf.SetIsBigView(!1), await Promise.all(e); this.GetItem(3).SetUIActive(this.wlf.NeedShowTips); this.wlf.NeedShowTips && this.Zzf.OnRefreshByData(this.wlf.ShortMessage); this.GetButton(1)?.RootUIComp.SetUIActive(!1); this.wlf.NeedForceReadAllMsg ? this.Mlf && (this.Mlf.OnMsgReadFinished = () =>
        {
            this.GetButton(1)?.RootUIComp.SetUIActive(!0)
        }) : this.GetButton(1)?.RootUIComp.SetUIActive(!0); e = this.wlf.ShortMessage.Id, (t = await ModelManager_1.ModelManager.PhoneMsgModel.CreateShortMessageDisplayDataByShortMsgId(e)) ? (this.Mlf.RefreshByData(t), (t = new LogReportDefine_1.OnOpenPhoneViewLogEvent).i_open_way = 6; t.i_reason = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t); this.Mlf.LogReport(e, 2); this.wlf.NeedShowTips ? this.tbi("Start_Pop_Small") : this.tbi("Start_Small")) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "PhoneMsgPanelViewSmall打开失败: 没有找到对应的ShortMessageDisplayData"); this.CloseMe())) : this.CloseMe()) : (Log_1.Log.CheckError() && Log_1.Log.Error("PhoneSystem", 44, "聊天气泡&背景未初始化完成，不能打开手机通讯大界面。"); this.CloseMe())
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
        var t;
        i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(e);
        i && (t = this.GetItem(9)) && ((i = i.Spinepre) ? (t.SetUIActive(!0); this.SyM !== i ? (this.yyM?.Destroy(); this.yyM = new PhoneSystemCharm_1.PhoneSystemCharm; this.SyM = i; this.IyM(i, t, e)) : (this.yyM?.SetActive(!0); this.yyM?.Play(e))) : (t.SetUIActive(!1); this.yyM?.SetActive(!1)))
    }
    async IyM(e, t, i)
    {
        await this.yyM.CreateThenShowByPathAsync(e, t);
        this.yyM.Play(i), HotKeyComponentUtil_1.HotKeyComponentUtil.SetupComponents(this.RootItem, "PhonePetInteractCallback", () => this.yyM.TriggerInteract())
    }
    OYS(e)
    {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(e);
        i = this.GetTexture(4);
        s = this.GetItem(6);
        s = (t.BgTitle1 && i ? (this.SetTextureByPath(t.BgTitle1, i); this.bYS?.SetActive(!1)) : t.PrefabTitle1 && s && (this.BYS !== t.PrefabTitle1 && (this.bYS?.Destroy(); this.bYS = new UiPanelBase_1.UiPanelBase; this.oSM(t.PrefabTitle1, s); this.BYS = t.PrefabTitle1); this.bYS?.SetActive(!0), i) && this.SetTextureByPath(ModelManager_1.ModelManager.PhoneMsgModel.GetEmptyTexturePath(), i), t.TxtTitle1 && this.GetText(5)?.SetColor(UE.Color.FromHex(t.TxtTitle1)), ModelManager_1.ModelManager.PhoneMsgModel.IsDefaultTheme(e));
        this.GetTexture(7)?.SetUIActive(s);
        this.GetTexture(8)?.SetUIActive(!s)
    }
    async oSM(e, t)
    {
        await this.bYS.CreateThenShowByPathAsync(e, t);
        e = this.bYS.GetRootItem();
        e?.IsValid() && (this.tSM?.Clear(); this.tSM = new LevelSequencePlayer_1.LevelSequencePlayer(e); this.tSM.PlayLevelSequenceByName("Idle"))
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
        this.yyM?.Destroy();
        this.yyM = void 0;
        this.Hea?.Clear();
        this.Hea = void 0;
        this.tSM?.Clear();
        this.tSM = void 0
    }
}
exports.PhoneMsgPanelViewSmall = PhoneMsgPanelViewSmall;
//# sourceMappingURL=PhoneMsgPanelViewSmall.js.map

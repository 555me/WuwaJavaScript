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
        this.eZM = void 0;
        this.tZM = "";
        this.aLM = void 0;
        this.uLM = "";
        this.uZM = void 0;
        this.u1f = () =>
        {
            this.gLM(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId);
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
        i && (t = this.GetItem(9)) && ((i = i.Spinepre) ? (t.SetUIActive(!0); this.tZM !== i ? (this.eZM?.Destroy(); this.eZM = new PhoneSystemCharm_1.PhoneSystemCharm; this.tZM = i; this.oZM(i, t, e)) : (this.eZM?.SetActive(!0); this.eZM?.Play(e))) : (t.SetUIActive(!1); this.eZM?.SetActive(!1)))
    }
    async oZM(e, t, i)
    {
        await this.eZM.CreateThenShowByPathAsync(e, t);
        this.eZM.Play(i), HotKeyComponentUtil_1.HotKeyComponentUtil.SetupComponents(this.RootItem, "PhonePetInteractCallback", () => this.eZM.TriggerInteract())
    }
    gLM(e)
    {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(e);
        i = this.GetTexture(4);
        s = this.GetItem(6);
        s = (t.BgTitle1 && i ? (this.SetTextureByPath(t.BgTitle1, i); this.aLM?.SetActive(!1)) : t.PrefabTitle1 && s && (this.uLM !== t.PrefabTitle1 && (this.aLM?.Destroy(); this.aLM = new UiPanelBase_1.UiPanelBase; this.mZM(t.PrefabTitle1, s); this.uLM = t.PrefabTitle1); this.aLM?.SetActive(!0), i) && this.SetTextureByPath(ModelManager_1.ModelManager.PhoneMsgModel.GetEmptyTexturePath(), i), t.TxtTitle1 && this.GetText(5)?.SetColor(UE.Color.FromHex(t.TxtTitle1)), ModelManager_1.ModelManager.PhoneMsgModel.IsDefaultTheme(e));
        this.GetTexture(7)?.SetUIActive(s);
        this.GetTexture(8)?.SetUIActive(!s)
    }
    async mZM(e, t)
    {
        await this.aLM.CreateThenShowByPathAsync(e, t);
        e = this.aLM.GetRootItem();
        e?.IsValid() && (this.uZM?.Clear(); this.uZM = new LevelSequencePlayer_1.LevelSequencePlayer(e); this.uZM.PlayLevelSequenceByName("Idle"))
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
        this.eZM?.Destroy();
        this.eZM = void 0;
        this.Hea?.Clear();
        this.Hea = void 0;
        this.uZM?.Clear();
        this.uZM = void 0
    }
}
exports.PhoneMsgPanelViewSmall = PhoneMsgPanelViewSmall;
//# sourceMappingURL=PhoneMsgPanelViewSmall.js.map

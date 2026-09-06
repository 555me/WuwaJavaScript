"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoleLangCustomView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem");
LanguageUpdateManager_1 = require("../../../../Launcher/Update/LanguageUpdateManager");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../../../GameSettings/GameSettingsDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
UiManager_1 = require("../../../Ui/UiManager");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
RoleLangCustomElementTabItem_1 = require("./Item/RoleLangCustomElementTabItem");
RoleLangCustomLangFilter_1 = require("./Item/RoleLangCustomLangFilter");
RoleLangCustomLangSelectItem_1 = require("./Item/RoleLangCustomLangSelectItem");
RoleLangCustomRoleItem_1 = require("./Item/RoleLangCustomRoleItem");
HELP_ID = 615;
FILTER_RULE_ID = 1;
filterGroupId = 1;
filterTypeId = 1;
filterTypeLanguageId = 47;
FILTER_ALL_ID = 0;
class RoleLangCustomView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.CurElement = -1;
        this.CurRoleId = 0;
        this.CurVoiceIndex = 0;
        this.CurStateData = void 0;
        this.CaptionItem = void 0;
        this.RoleCustomItem = void 0;
        this.TopElementScroll = void 0;
        this.RoleItemScroll = void 0;
        this.VoiceScroll = void 0;
        this.RoleList = [];
        this.FilterRuleMap = new Map;
        this.CurrentIsPlayingInfo = void 0;
        this.PlayAudioHandle = void 0;
        this.OldAudioCode = void 0;
        this.OldCodeRoleId = void 0;
        this.IsNormalEnd = !0;
        this.ConfirmBtn = void 0;
        this.FromRoleView = !1;
        this.LGu = () =>
        {
            this.CloseMe()
        };
        this.ml0 = () =>
        {
            this.FromRoleView && void 0 === ModelManager_1.ModelManager.MenuModel.GetMenuDataByFunctionId(GameSettingsDefine_1.EFunction.VOICEPACKMANAGER) && ModelManager_1.ModelManager.MenuModel.CreateConfigByBaseConfig(), UiManager_1.UiManager.OpenView("VoiceLanguageDownloadView", [ModelManager_1.ModelManager.MenuModel.GetMenuDataByFunctionId(GameSettingsDefine_1.EFunction.VOICEPACKMANAGER), void 0])
        };
        this.gl0 = e =>
        {
            switch (ModelManager_1.ModelManager.RoleLangCustomModel.GetDownloadStatus(
                {
                    RoleId: this.CurRoleId,
                    LangIndex: this.CurVoiceIndex
                }))
            {
                case 2:
                    this.StopCurrentAudioEvent();
                    var t = {
                        RoleId: this.CurRoleId,
                        Lang: this.CurVoiceIndex,
                        NeedRequest: !0,
                        IsCustom: !0,
                        IsCover: !1
                    };
                    ModelManager_1.ModelManager.RoleLangCustomModel.SetPlayerVoice(t), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Notice_VoiceDIY_Setting_Success");
                    this.PlayAudioHandle = ModelManager_1.ModelManager.RoleLangCustomModel.PlayVoiceOnSetVoice(this.CurRoleId);
                    break;
                case 1:
                    var t = {
                        RoleId: this.CurRoleId,
                        LangIndex: this.CurVoiceIndex
                    };
                    if (ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager().IsDownloading(t)) return;
                    this.wNv(), ModelManager_1.ModelManager.RoleLangCustomModel.StartDownloading(t);
                    break;
                case 0:
                    ModelManager_1.ModelManager.RoleLangCustomModel.CheckPackageAudioDownloading(this.CurVoiceIndex) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("VoiceDIY_Tips_DownloadingEntireVoice") : (t = {
                        RoleId: this.CurRoleId,
                        LangIndex: this.CurVoiceIndex
                    }, ModelManager_1.ModelManager.RoleLangCustomModel.StartDownloading(t); this.wNv())
            }
        };
        this.fl0 = () =>
        {
            var e = {
                RoleId: this.CurRoleId,
                RefreshCallback: () =>
                {
                    this.Tl0(this.CurRoleId)
                },
                CloseCallback: this.Nlv
            };
            UiManager_1.UiManager.OpenView("RoleLangRemoveView", e);
            this.GetScrollViewWithScrollbar(7).RootUIComp.SetAlpha(0)
        };
        this.Nlv = () =>
        {
            this.GetScrollViewWithScrollbar(7).RootUIComp.SetAlpha(1)
        };
        this.Cl0 = () =>
        {
            var e = new RoleLangCustomElementTabItem_1.RoleLangCustomElementTabItem;
            return e.OnToggleStateChangedCallback = this.pl0;
            e.OnToggleSelectedCheck = this.vl0, e
        };
        this.pl0 = e =>
        {
            (this.CurElement = e) === FILTER_ALL_ID ? this.FilterRuleMap.get(filterTypeId).clear() : (this.FilterRuleMap.get(filterTypeId).clear(); this.FilterRuleMap.get(filterTypeId).set(e, ""));
            const s = ModelManager_1.ModelManager.FilterModel.GetFilterList(this.RoleList, filterGroupId; this.FilterRuleMap);
            e = 0 === s.length;
            this.GetItem(2)?.SetUIActive(e);
            this.RoleItemScroll.SetActive(!e);
            this.GetItem(5)?.SetUIActive(!e);
            for (const t of this.TopElementScroll.GetScrollItemList()) t.RefreshSelected();
            this.RoleItemScroll.RefreshByData(s, () =>
            {
                let t = !1;
                i = 0;
                for (let e = 0; e < s.length; e++)
                    if (s[e].GetRoleId() === this.CurRoleId)
                    {
                        t = !0;
                        i = e;
                        break
                    }! t && 0 < s.length && (this.CurRoleId = s[0].GetRoleId(); this.RoleItemScroll.GetScrollItemByIndex(0)?.SetSelected(!0, !0));
                var e = this.RoleItemScroll.GetItemByIndex(i);
                this.GetScrollViewWithScrollbar(3).ScrollToTopLater(e, !1)
            }, !0)
        };
        this.vl0 = e => e === this.CurElement;
        this.uyi = () =>
        {
            var e = new RoleLangCustomRoleItem_1.RoleLangCustomRoleItem;
            return e.OnToggleStateChangedCallback = this.yl0;
            e.OnToggleSelectedCheck = this.Sl0, e
        };
        this.yl0 = e =>
        {
            this.CurRoleId = e;
            var t = LanguageUpdateManager_1.LanguageUpdateManager.GetAllLanguageTypeForAudio();
            i = (t.sort((e, t) => e - t), []);
            this.CurVoiceIndex = ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(e);
            for (const o of t)
            {
                var s = {
                    RoleId: e,
                    LangIndex: o
                };
                o === this.CurVoiceIndex && (this.CurStateData = s), i.push(s)
            }
            this.StopCurrentAudioEvent();
            this.CurrentIsPlayingInfo = void 0;
            this.VoiceScroll.RefreshByData(i);
            this.ConfirmBtn?.SetEnableClick(!1);
            this.ConfirmBtn?.SetShowText("Btn_Applying_VoiceDIY");
            for (const a of this.RoleItemScroll.GetScrollItemList()) a.RefreshByData();
            t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
            ModelManager_1.ModelManager.RoleModel.IsMainRole(e) ? this.GetText(6)?.SetText(ModelManager_1.ModelManager.FunctionModel.GetPlayerName() ?? "") : this.GetText(6)?.ShowTextNew(t.Name)
        };
        this.Sl0 = e => e === this.CurRoleId;
        this.Ml0 = () =>
        {
            var e = new RoleLangCustomLangSelectItem_1.RoleLangCustomLangSelectItem;
            return e.OnToggleStateChangedCallback = this.El0;
            e.OnToggleSelectedCheck = this.Il0;
            e.CheckCurrentIsPlayingCallback = this.qB0;
            e.OnPlayAudioCallback = this.GB0, e
        };
        this.El0 = e =>
        {
            this.CurVoiceIndex = e.LangIndex;
            this.CurStateData = e;
            this.RefreshConfirmBtn();
            for (const t of this.VoiceScroll.GetScrollItemList()) t.SetSelected(this.Il0(t.ItemData))
        };
        this.qB0 = e => void 0 !== this.PlayAudioHandle && e === this.CurrentIsPlayingInfo;
        this.GB0 = e =>
        {
            var t, i;
            this.StopCurrentAudioEvent();
            e === this.CurrentIsPlayingInfo ? this.CurrentIsPlayingInfo = void 0 : (void 0 !== this.CurrentIsPlayingInfo && (this.IsNormalEnd = !1; this.StopCurrentAudioEvent(); this.RefreshVoiceItemButtonState()); this.CurrentIsPlayingInfo = e; i = ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(e.RoleId); this.OldAudioCode = LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(i).AudioCode; this.OldCodeRoleId = e.RoleId; i = e.LangIndex; i = LanguageSystem_1.LanguageSystem.GetLanguageDefineByType(i); t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(e.RoleId), AudioSystem_1.AudioSystem.SetStateByString(t, i.AudioCode); t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e.RoleId); i = ConfigManager_1.ConfigManager.AudioConfig.GetRoleConfig(t.GetRoleSkinId()); this.PlayAudioHandle = AudioSystem_1.AudioSystem.PostEvent(i.JoinTeamEvent, void 0,
            {
                CallbackMask: 1,
                CallbackHandler: (e, t) =>
                {
                    0 === e && this.IsNormalEnd && (this.PlayAudioHandle = void 0; this.StopCurrentAudioEvent(); this.RefreshVoiceItemButtonState(); this.CurrentIsPlayingInfo = void 0);
                    this.IsNormalEnd = !0
                }
            }))
        };
        this.Il0 = e => this.CurVoiceIndex === e.LangIndex;
        this.Tl0 = e =>
        {
            e !== this.CurRoleId && -1 !== e || this.yl0(this.CurRoleId)
        };
        this.wl0 = () =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HELP_ID)
        };
        this.m90 = e =>
        {
            e < 0 ? this.FilterRuleMap.get(filterTypeLanguageId).clear() : (this.FilterRuleMap.get(filterTypeLanguageId).clear(); this.FilterRuleMap.get(filterTypeLanguageId).set(e, ""));
            const i = ModelManager_1.ModelManager.FilterModel.GetFilterList(this.RoleList, filterGroupId; this.FilterRuleMap);
            e = 0 === i.length;
            this.GetItem(2)?.SetUIActive(e);
            this.RoleItemScroll.SetActive(!e);
            this.GetItem(5)?.SetUIActive(!e);
            for (const t of this.TopElementScroll.GetScrollItemList()) t.RefreshSelected();
            this.RoleItemScroll.RefreshByData(i, () =>
            {
                let e = !1;
                for (const t of i)
                    if (t.GetRoleId() === this.CurRoleId)
                    {
                        e = !0;
                        break
                    }! e && 0 < i.length && (this.CurRoleId = i[0].GetRoleId(); this.RoleItemScroll.GetScrollItemByIndex(0)?.SetSelected(!0, !0))
            }, !0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIButtonComponent], [2, UE.UIItem], [3, UE.UIScrollViewWithScrollbarComponent], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIScrollViewWithScrollbarComponent], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIButtonComponent], [12, UE.UIScrollViewWithScrollbarComponent]];
        this.BtnBindInfo = [[1;
this.ml0], [11;
this.fl0]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleLangCustomRefresh; this.Tl0)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleLangCustomRefresh; this.Tl0)
    }
    async OnBeforeStartAsync()
    {
        this.RoleCustomItem = new RoleLangCustomLangFilter_1.RoleLangCustomLangFilter;
        this.RoleCustomItem.OnToggleChange = this.m90, await this.RoleCustomItem.CreateThenShowByActorAsync(this.GetItem(9).GetOwner()), await ModelManager_1.ModelManager.RoleLangCustomModel.RequestServerVoiceData()
    }
    OnStart()
    {
        this.FromRoleView = void 0 === ModelManager_1.ModelManager.MenuModel.GetMenuDataByFunctionId(GameSettingsDefine_1.EFunction.VOICEPACKMANAGER);
        this.FromRoleView || ControllerHolder_1.ControllerHolder.ResourceManagerController.ChangeHttpTickFrequency();
        this.CurRoleId = ModelManager_1.ModelManager.RoleLangCustomModel.RoleViewRoleId;
        ModelManager_1.ModelManager.RoleLangCustomModel.RoleViewRoleId = 0;
        this.CaptionItem = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.CaptionItem.SetCloseCallBack(this.LGu);
        this.CaptionItem.SetHelpCallBack(this.wl0);
        this.FilterRuleMap.set(filterTypeId, new Map);
        this.FilterRuleMap.set(filterTypeLanguageId, new Map);
        this.RoleList = ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleList();
        this.TopElementScroll = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(12); this.Cl0);
        this.RoleItemScroll = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3); this.uyi);
        this.VoiceScroll = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7); this.Ml0);
        this.ConfirmBtn = new ButtonItem_1.ButtonItem(this.GetItem(10));
        this.ConfirmBtn.SetFunction(this.gl0);
        var e = ModelManager_1.ModelManager.RoleLangCustomModel.NeedDeleteButton();
        this.GetButton(1)?.RootUIComp.SetUIActive(e);
        this.GetButton(11)?.RootUIComp.SetUIActive(e);
        this.InitTab()
    }
    OnAfterShow()
    {
        ModelManager_1.ModelManager.RoleLangCustomModel.CheckServerVoiceDataSame(!0)
    }
    OnBeforeDestroy()
    {
        this.FromRoleView ? void 0 !== ModelManager_1.ModelManager.MenuModel.GetMenuDataByFunctionId(GameSettingsDefine_1.EFunction.VOICEPACKMANAGER) && ModelManager_1.ModelManager.MenuModel.ClearMenuDataMap() : ControllerHolder_1.ControllerHolder.ResourceManagerController.RestoreHttpTickFrequency();
        this.StopCurrentAudioEvent()
    }
    OnTick(e)
    {
        let t = !1;
        for (const i of this.VoiceScroll.GetScrollItemList()) t = i.OnTick(e) || t;
        t && this.El0(this.CurStateData)
    }
    InitTab()
    {
        this.CurElement = -1;
        var e = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(FILTER_RULE_ID);
        t = [FILTER_ALL_ID];
        for (const i of e.IdList) t.push(i);
        this.TopElementScroll.RefreshByData(t, () =>
        {
            this.TopElementScroll.GetScrollItemList()[0].SetSelected(!0, !0), 0 !== this.CurRoleId && this.yl0(this.CurRoleId)
        })
    }
    RefreshVoiceItemButtonState()
    {
        for (const e of this.VoiceScroll.GetScrollItemList()) e.RefreshButtonState()
    }
    StopCurrentAudioEvent()
    {
        var e;
        this.OldAudioCode && (e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(this.OldCodeRoleId), AudioSystem_1.AudioSystem.SetStateByString(e; this.OldAudioCode));
        this.PlayAudioHandle && AudioSystem_1.AudioSystem.ExecuteAction(this.PlayAudioHandle, 0);
        this.PlayAudioHandle = void 0;
        this.OldAudioCode = void 0;
        this.OldCodeRoleId = void 0
    }
    RefreshConfirmBtn()
    {
        var e = this.CurStateData;
        switch (ModelManager_1.ModelManager.RoleLangCustomModel.GetDownloadStatus(e))
        {
            case 2:
                var t = ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(e.RoleId) === e.LangIndex;
                t = (this.ConfirmBtn?.SetEnableClick(!t), t ? "Btn_Applying_VoiceDIY" : "Btn_Apply_VoiceDIY");
                this.ConfirmBtn?.SetShowText(t);
                break;
            case 1:
                ModelManager_1.ModelManager.RoleLangCustomModel.GetUpdateManager().IsDownloading(e) ? (this.ConfirmBtn?.SetEnableClick(!1); this.ConfirmBtn?.SetShowText("Btn_Downloading_VoiceDIY")) : (this.ConfirmBtn?.SetEnableClick(!0); this.ConfirmBtn?.SetShowText("Btn_Download_VoiceDIY"));
                break;
            case 0:
                this.ConfirmBtn?.SetEnableClick(!0);
                this.ConfirmBtn?.SetShowText("Btn_Download_VoiceDIY")
        }
    }
    wNv()
    {
        for (const e of this.VoiceScroll.GetScrollItemList())
            if (e.ItemData.RoleId === this.CurStateData.RoleId && e.ItemData.LangIndex === this.CurStateData.LangIndex)
            {
                e.SetNeedTick(!0);
                break
            }
    }
}
exports.RoleLangCustomView = RoleLangCustomView;
//# sourceMappingURL=RoleLangCustomView.js.map

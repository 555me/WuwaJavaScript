"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleLangCustomView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    LanguageSystem_1 = require("../../../../Core/Common/LanguageSystem"),
    LanguageUpdateManager_1 = require("../../../../Launcher/Update/LanguageUpdateManager"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    RoleLangCustomElementTabItem_1 = require("./Item/RoleLangCustomElementTabItem"),
    RoleLangCustomLangFilter_1 = require("./Item/RoleLangCustomLangFilter"),
    RoleLangCustomLangSelectItem_1 = require("./Item/RoleLangCustomLangSelectItem"),
    RoleLangCustomRoleItem_1 = require("./Item/RoleLangCustomRoleItem"),
    HELP_ID = 615,
    FILTER_RULE_ID = 1,
    filterGroupId = 1,
    filterTypeId = 1,
    filterTypeLanguageId = 47,
    FILTER_ALL_ID = 0;
class RoleLangCustomView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CurElement = -1, this.CurRoleId = 0, this.CurVoiceIndex = 0, this
            .CaptionItem = void 0, this.RoleCustomItem = void 0, this.TopElementScroll = void 0, this
            .RoleItemScroll = void 0, this.VoiceScroll = void 0, this.RoleList = [], this.FilterRuleMap =
            new Map, this.CurrentIsPlayingInfo = void 0, this.PlayAudioHandle = void 0, this.OldAudioCode =
            void 0, this.OldCodeRoleId = void 0, this.IsNormalEnd = !0, this.ConfirmBtn = void 0, this.LGu =
        () => {
                this.CloseMe()
            }, this.al0 = () => {}, this.hl0 = t => {
                ModelManager_1.ModelManager.RoleLangCustomModel.CheckIsDownloadComplete(this.CurRoleId, this
                    .CurVoiceIndex) && ModelManager_1.ModelManager.RoleLangCustomModel.SetPlayerVoice(this
                    .CurRoleId, this.CurVoiceIndex)
            }, this.ll0 = () => {
                UiManager_1.UiManager.OpenView("RoleLangRemoveView", this.CurRoleId)
            }, this._l0 = () => {
                var t = new RoleLangCustomElementTabItem_1.RoleLangCustomElementTabItem;
                return t.OnToggleStateChangedCallback = this.ul0, t.OnToggleSelectedCheck = this.cl0, t
            }, this.ul0 = t => {
                (this.CurElement = t) === FILTER_ALL_ID ? this.FilterRuleMap.get(filterTypeId)
                    .clear() : (this.FilterRuleMap.get(filterTypeId)
                        .clear(), this.FilterRuleMap.get(filterTypeId)
                        .set(t, ""));
                const i = ModelManager_1.ModelManager.FilterModel.GetFilterList(this.RoleList, filterGroupId,
                    this.FilterRuleMap);
                t = 0 === i.length;
                this.GetItem(2)
                    ?.SetUIActive(t), this.RoleItemScroll.SetActive(!t), this.GetItem(5)
                    ?.SetUIActive(!t);
                for (const e of this.TopElementScroll.GetScrollItemList()) e.RefreshSelected();
                this.RoleItemScroll.RefreshByData(i, () => {
                    let t = !1;
                    for (const e of i)
                        if (e.GetRoleId() === this.CurRoleId) {
                            t = !0;
                            break
                        }! t && 0 < i.length && (this.CurRoleId = i[0].GetRoleId(), this.RoleItemScroll
                        .GetScrollItemByIndex(0)
                        ?.SetSelected(!0, !0))
                }, !0)
            }, this.cl0 = t => t === this.CurElement, this.uyi = () => {
                var t = new RoleLangCustomRoleItem_1.RoleLangCustomRoleItem;
                return t.OnToggleStateChangedCallback = this.dl0, t.OnToggleSelectedCheck = this.ml0, t
            }, this.dl0 = t => {
                this.CurRoleId = t;
                var e = LanguageUpdateManager_1.LanguageUpdateManager.GetAllLanguageTypeForAudio(),
                    i = (e.sort((t, e) => t - e), []);
                for (const s of e) i.push({
                    RoleId: t,
                    LangIndex: s
                });
                this.StopCurrentAudioEvent(), this.CurrentIsPlayingInfo = void 0, this.CurVoiceIndex =
                    ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(t), this.VoiceScroll
                    .RefreshByData(i), this.ConfirmBtn?.SetEnableClick(!1), this.ConfirmBtn?.SetShowText(
                        "Btn_Applying_VoiceDIY");
                for (const o of this.RoleItemScroll.GetScrollItemList()) o.RefreshByData();
                e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t);
                this.GetText(6)
                    ?.ShowTextNew(e.Name)
            }, this.ml0 = t => t === this.CurRoleId, this.gl0 = () => {
                var t = new RoleLangCustomLangSelectItem_1.RoleLangCustomLangSelectItem;
                return t.OnToggleStateChangedCallback = this.fl0, t.OnToggleSelectedCheck = this.Cl0, t
                    .CheckCurrentIsPlayingCallback = this.iB0, t.OnPlayAudioCallback = this.rB0, t
            }, this.fl0 = t => {
                var e = ModelManager_1.ModelManager.RoleLangCustomModel.GetRoleLangType(t.RoleId) === t
                    .LangIndex,
                    e = (this.ConfirmBtn?.SetEnableClick(!e), this.ConfirmBtn?.SetShowText(
                        "Btn_Apply_VoiceDIY"), this.CurVoiceIndex = t.LangIndex, this.VoiceScroll
                        .GetScrollItemList());
                for (const i of e) i.SetSelected(this.Cl0(i.ItemData))
            }, this.iB0 = t => void 0 !== this.PlayAudioHandle && t === this.CurrentIsPlayingInfo, this.rB0 =
            t => {
                var e, i;
                this.StopCurrentAudioEvent(), t === this.CurrentIsPlayingInfo ? this.CurrentIsPlayingInfo =
                    void 0 : (void 0 !== this.CurrentIsPlayingInfo && (this.IsNormalEnd = !1, this
                            .StopCurrentAudioEvent(), this.RefreshVoiceItemButtonState()), this
                        .CurrentIsPlayingInfo = t, i = ModelManager_1.ModelManager.RoleLangCustomModel
                        .GetRoleLangType(t.RoleId), this.OldAudioCode = LanguageSystem_1.LanguageSystem
                        .GetLanguageDefineByType(i)
                        .AudioCode, this.OldCodeRoleId = t.RoleId, i = t.LangIndex, i = LanguageSystem_1
                        .LanguageSystem.GetLanguageDefineByType(i), e = ConfigManager_1.ConfigManager.RoleConfig
                        .GetRoleLangStateGroup(t.RoleId), AudioSystem_1.AudioSystem.SetStateByString(e, i
                            .AudioCode), e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t.RoleId),
                        i = ConfigManager_1.ConfigManager.AudioConfig.GetRoleConfig(e.GetRoleSkinId()), this
                        .PlayAudioHandle = AudioSystem_1.AudioSystem.PostEvent(i.JoinTeamEvent, void 0, {
                            CallbackMask: 1,
                            CallbackHandler: (t, e) => {
                                0 === t && this.IsNormalEnd && (this.PlayAudioHandle = void 0, this
                                    .StopCurrentAudioEvent(), this.RefreshVoiceItemButtonState(),
                                    this.CurrentIsPlayingInfo = void 0), this.IsNormalEnd = !0
                            }
                        }))
            }, this.Cl0 = t => this.CurVoiceIndex === t.LangIndex, this.pl0 = t => {
                t === this.CurRoleId && this.dl0(this.CurRoleId)
            }, this.Sl0 = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HELP_ID)
            }, this._70 = t => {
                t < 0 ? this.FilterRuleMap.get(filterTypeLanguageId)
                    .clear() : (this.FilterRuleMap.get(filterTypeLanguageId)
                        .clear(), this.FilterRuleMap.get(filterTypeLanguageId)
                        .set(t, ""));
                const i = ModelManager_1.ModelManager.FilterModel.GetFilterList(this.RoleList, filterGroupId,
                    this.FilterRuleMap);
                t = 0 === i.length;
                this.GetItem(2)
                    ?.SetUIActive(t), this.RoleItemScroll.SetActive(!t), this.GetItem(5)
                    ?.SetUIActive(!t);
                for (const e of this.TopElementScroll.GetScrollItemList()) e.RefreshSelected();
                this.RoleItemScroll.RefreshByData(i, () => {
                    let t = !1;
                    for (const e of i)
                        if (e.GetRoleId() === this.CurRoleId) {
                            t = !0;
                            break
                        }! t && 0 < i.length && (this.CurRoleId = i[0].GetRoleId(), this.RoleItemScroll
                        .GetScrollItemByIndex(0)
                        ?.SetSelected(!0, !0))
                }, !0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIScrollViewWithScrollbarComponent]
        ], this.BtnBindInfo = [
            [1, this.al0],
            [11, this.ll0]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoleLangCustomRefresh, this.pl0)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleLangCustomRefresh, this.pl0)
    }
    async OnBeforeStartAsync() {
        this.RoleCustomItem = new RoleLangCustomLangFilter_1.RoleLangCustomLangFilter, this.RoleCustomItem
            .OnToggleChange = this._70, await this.RoleCustomItem.CreateThenShowByActorAsync(this.GetItem(9)
                .GetOwner()), await ModelManager_1.ModelManager.RoleLangCustomModel.RequestServerVoiceData()
    }
    OnStart() {
        this.CurRoleId = ModelManager_1.ModelManager.RoleLangCustomModel.RoleViewRoleId, ModelManager_1
            .ModelManager.RoleLangCustomModel.RoleViewRoleId = 0, this.CaptionItem = new PopupCaptionItem_1
            .PopupCaptionItem(this.GetItem(0)), this.CaptionItem.SetCloseCallBack(this.LGu), this.CaptionItem
            .SetHelpCallBack(this.Sl0), this.FilterRuleMap.set(filterTypeId, new Map), this.FilterRuleMap.set(
                filterTypeLanguageId, new Map), this.RoleList = ModelManager_1.ModelManager.RoleLangCustomModel
            .GetRoleList(), this.TopElementScroll = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(12), this._l0), this.RoleItemScroll = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), this.uyi), this.VoiceScroll =
            new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(7), this.gl0), this
            .ConfirmBtn = new ButtonItem_1.ButtonItem(this.GetItem(10)), this.ConfirmBtn.SetFunction(this.hl0),
            this.InitTab()
    }
    OnAfterShow() {
        ModelManager_1.ModelManager.RoleLangCustomModel.CheckServerVoiceDataSame()
    }
    OnBeforeDestroy() {
        this.StopCurrentAudioEvent()
    }
    InitTab() {
        this.CurElement = -1;
        var t = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(FILTER_RULE_ID),
            e = [FILTER_ALL_ID];
        for (const i of t.IdList) e.push(i);
        this.TopElementScroll.RefreshByData(e, () => {
            this.TopElementScroll.GetScrollItemList()[0].SetSelected(!0, !0), 0 !== this.CurRoleId &&
                this.dl0(this.CurRoleId)
        })
    }
    RefreshVoiceItemButtonState() {
        for (const t of this.VoiceScroll.GetScrollItemList()) t.RefreshButtonState()
    }
    StopCurrentAudioEvent() {
        var t;
        this.OldAudioCode && (t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleLangStateGroup(this
                .OldCodeRoleId), AudioSystem_1.AudioSystem.SetStateByString(t, this.OldAudioCode)), this
            .PlayAudioHandle && AudioSystem_1.AudioSystem.ExecuteAction(this.PlayAudioHandle, 0), this
            .PlayAudioHandle = void 0, this.OldAudioCode = void 0, this.OldCodeRoleId = void 0
    }
}
exports.RoleLangCustomView = RoleLangCustomView;
//# sourceMappingURL=RoleLangCustomView.js.map

"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GetLinkBtn = exports.SettingViewLeftCharmItemData = exports.SettingViewLeftThemeItemData = exports.SettingViewLeftBgItemData = exports.SettingViewLeftDialogItemData = exports.PhoneMsgCharmItem = exports.PhoneMsgBgItem = exports.PhoneMsgDialogItem = exports.SettingPanelChatRightItem = exports.SettingPanelChatItem = exports.PhoneMsgSettingView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager");
HotKeyComponentUtil_1 = require("../../UiNavigation/UIComponent/HotKeyComponentUtil");
SyncGridProxyAbstract_1 = require("../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../Util/LguiUtil");
MultiTemplateScrollView_1 = require("../../Util/ScrollView/MultiTemplateScrollView");
PhoneSystemDefine_1 = require("../PhoneSystemDefine");
PhoneMsgThemeItem_1 = require("./PhoneMsgThemeItem");
PhoneSystemTopic_1 = require("./PhoneSystemTopic");
class PhoneMsgSettingView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.hfm = void 0;
        this.Llf = void 0;
        this.m8t = void 0;
        this.g5C = void 0;
        this.Plf = [];
        this.Alf = [];
        this.MLM = [];
        this.ELM = [];
        this.OAf = 0;
        this.S7f = -1;
        this.GAf = 0;
        this.M7f = -1;
        this.ILM = 0;
        this.TLM = -1;
        this.RLM = 0;
        this.wLM = -1;
        this.f5C = void 0;
        this.MEf = void 0;
        this.LLM = void 0;
        this.XAt = () =>
        {
            this.MEf.OnNameChange();
            this.LLM.RightChatItem.OnNameChange()
        };
        this.BNe = () =>
        {
            var t = this.Plf.some(t => t.Data.IsHasRedDot());
            t = (this.GetItem(18).SetUIActive(t); this.Alf.some(t => t.Data.IsHasRedDot()));
            t = (this.GetItem(19).SetUIActive(t); this.MLM.some(t => t.Data.IsHasRedDot()));
            t = (this.GetItem(22).SetUIActive(t); this.ELM.some(t => t.Data.IsHasRedDot()));
            this.GetItem(23).SetUIActive(t)
        };
        this.uBf = () =>
        {
            this.Flf();
            this.Nlf();
            this.PLM();
            this.bLM();
            this.klf(!0);
            this.C5C()
        };
        this.RUp = () =>
        {
            this.Flf();
            this.Nlf();
            this.bLM();
            this.PLM();
            this.klf(!1);
            this.C5C()
        };
        this.xlf = () =>
        {
            0 !== this.hfm && this.dfm(0)
        };
        this.Blf = () =>
        {
            1 !== this.hfm && this.dfm(1)
        };
        this.DLM = () =>
        {
            2 !== this.hfm && this.dfm(2)
        };
        this.ALM = () =>
        {
            3 !== this.hfm && this.dfm(3)
        };
        this.klf = (t = !0) =>
        {
            switch (this.hfm)
            {
                case 0:
                    for (const r of this.Plf) r.Data.IsSelected = !1;
                    if (t) this.Plf[0].Data.IsSelected = !0;
                    this.S7f = 0;
                    else
                        for (let t = 0; t < this.Plf.length; t++)
                        {
                            var i = this.Plf[t];
                            if (i.GetDialogId() === this.OAf)
                            {
                                i.Data.IsSelected = !0;
                                this.S7f = t;
                                break
                            }
                        }
                    var s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Plf);
                    this.Llf.RefreshByData(s);
                    break;
                case 1:
                    for (const n of this.Alf) n.Data.IsSelected = !1;
                    if (t) this.Alf[0].Data.IsSelected = !0;
                    this.M7f = 0;
                    else
                        for (let t = 0; t < this.Alf.length; t++)
                        {
                            var e = this.Alf[t];
                            if (e.GetBgId() === this.GAf)
                            {
                                e.Data.IsSelected = !0;
                                this.M7f = t;
                                break
                            }
                        }
                    s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Alf);
                    this.Llf.RefreshByData(s);
                    break;
                case 2:
                    if (0 < this.MLM.length)
                    {
                        for (const o of this.MLM) o.Data.IsSelected = !1;
                        if (t) this.MLM[0].Data.IsSelected = !0;
                        this.TLM = 0;
                        else
                            for (let t = 0; t < this.MLM.length; t++)
                            {
                                var h = this.MLM[t];
                                if (h.GetThemeId() === this.ILM)
                                {
                                    h.Data.IsSelected = !0;
                                    this.TLM = t;
                                    break
                                }
                            }
                    }
                    s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.MLM);
                    this.Llf.RefreshByData(s);
                    break;
                case 3:
                    if (0 < this.ELM.length)
                    {
                        for (const l of this.ELM) l.Data.IsSelected = !1;
                        if (t) this.ELM[0].Data.IsSelected = !0;
                        this.wLM = 0;
                        else
                            for (let t = 0; t < this.ELM.length; t++)
                            {
                                var a = this.ELM[t];
                                if (a.GetCharmId() === this.RLM)
                                {
                                    a.Data.IsSelected = !0;
                                    this.wLM = t;
                                    break
                                }
                            }
                    }
                    s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.ELM);
                    this.Llf.RefreshByData(s)
            }
            this.f5C.RefreshSpeakerNameTextColor(this.GAf);
            this.MEf.RefreshSpeakerNameTextColor(this.GAf);
            this.LLM.LeftChatItem.RefreshSpeakerNameTextColor(this.GAf);
            this.LLM.RightChatItem.RefreshSpeakerNameTextColor(this.GAf)
        };
        this.qlf = (t, i) =>
        {
            if (0 <= this.S7f)
            {
                var s = this.S7f;
                this.Plf[s].Data.IsSelected = !1;
                const e = this.Llf.GetProxyByGridIndex(s);
                e?.SetToggleState(!1)
            }
            this.S7f = t;
            this.OAf = i.DialogId;
            i.IsSelected = !0;
            const e = this.Llf.GetProxyByGridIndex(t);
            e?.SetToggleState(!0);
            this.C5C();
            this.Olf()
        };
        this.Glf = (t, i) =>
        {
            if (0 <= this.M7f)
            {
                var s = this.M7f;
                this.Alf[s].Data.IsSelected = !1;
                const e = this.Llf.GetProxyByGridIndex(s);
                e?.SetToggleState(!1)
            }
            this.M7f = t;
            this.GAf = i.BgId;
            i.IsSelected = !0;
            const e = this.Llf.GetProxyByGridIndex(t);
            e?.SetToggleState(!0);
            this.C5C();
            this.WNe()
        };
        this.ULM = (t, i) =>
        {
            if (0 <= this.TLM)
            {
                var s = this.TLM;
                this.MLM[s].Data.IsSelected = !1;
                const e = this.Llf.GetProxyByGridIndex(s);
                e?.SetToggleState(!1)
            }
            this.TLM = t;
            this.ILM = i.ThemeId;
            i.IsSelected = !0;
            const e = this.Llf.GetProxyByGridIndex(t);
            e?.SetToggleState(!0);
            this.C5C();
            this.BLM()
        };
        this.xLM = (t, i) =>
        {
            if (0 <= this.wLM)
            {
                var s = this.wLM;
                this.ELM[s].Data.IsSelected = !1;
                const e = this.Llf.GetProxyByGridIndex(s);
                e?.SetToggleState(!1)
            }
            this.wLM = t;
            this.RLM = i.CharmId;
            i.IsSelected = !0;
            const e = this.Llf.GetProxyByGridIndex(t);
            e?.SetToggleState(!0);
            this.C5C();
            this.kLM()
        };
        this.OnBtnConfirmClick = () =>
        {
            var t = ModelManager_1.ModelManager.PhoneMsgModel;
            let i = t.CurrentUsingChatDialogId;
            s = t.CurrentUsingChatBgId;
            e = t.CurrentUsingChatThemeId;
            h = t.CurrentUsingChatCharmId;
            switch (this.hfm)
            {
                case 0:
                    i = this.OAf, t.RemoveChatShowRedDotById(this.OAf);
                    this.Llf.GetProxyByGridIndex(this.S7f)?.HideRedDot();
                    break;
                case 1:
                    s = this.GAf, t.RemoveChatShowRedDotById(this.GAf);
                    this.Llf.GetProxyByGridIndex(this.M7f)?.HideRedDot();
                    break;
                case 2:
                    e = this.ILM, t.RemoveChatShowRedDotById(this.ILM);
                    this.Llf.GetProxyByGridIndex(this.TLM)?.HideRedDot();
                    break;
                case 3:
                    h = this.RLM, t.RemoveChatShowRedDotById(this.RLM);
                    this.Llf.GetProxyByGridIndex(this.wLM)?.HideRedDot()
            }
            switch (this.hfm)
            {
                case 0:
                case 1:
                    ControllerHolder_1.ControllerHolder.PhoneMsgController.SendChangeChatDialogAndBgRequest(i, s);
                    break;
                case 2:
                    ControllerHolder_1.ControllerHolder.PhoneMsgController.SendChangeChatThemeRequest(e);
                    break;
                case 3:
                    ControllerHolder_1.ControllerHolder.PhoneMsgController.SendChangeChatCharmRequest(h)
            }
        };
        this.Jvt = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIHorizontalLayout], [2, UE.UIExtendToggle], [3, UE.UIExtendToggle], [4, UE.UIMultiTemplateScrollViewComponent], [5, UE.UIItem], [7, UE.UIItem], [6, UE.UIItem], [8, UE.UIItem], [9, UE.UIText], [10, UE.UITexture], [11, UE.UIText], [12, UE.UIText], [13, UE.UIItem], [14, UE.UITexture], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIExtendToggle], [21, UE.UIExtendToggle], [22, UE.UIItem], [23, UE.UIItem], [24, UE.UIItem], [25, UE.UIItem], [26, UE.UITexture], [27, UE.UITexture]];
        this.BtnBindInfo = [[2;
this.xlf], [3;
this.Blf], [20;
this.DLM], [21;
this.ALM]]
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.f5C = new SettingPanelChatItem;
        this.MEf = new SettingPanelChatRightItem;
        this.Llf = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(4));
        this.LLM = new PhoneSystemTopic_1.PhoneSystemTopic;
        this.m8t = new ButtonItem_1.ButtonItem;
        this.g5C = new GetLinkBtn, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.f5C.CreateThenShowByActorAsync(this.GetItem(17).GetOwner());
this.MEf.CreateThenShowByActorAsync(this.GetItem(13).GetOwner());
this.m8t.CreateThenShowByActorAsync(this.GetItem(8).GetOwner());
this.g5C.CreateThenShowByActorAsync(this.GetItem(16).GetOwner());
this.LLM.CreateByActorAsync(this.GetItem(25).GetOwner())]), HotKeyComponentUtil_1.HotKeyComponentUtil.SetupComponents(this.RootItem, "PhonePetInteractCallback", () => this.LLM.TriggerCharmInteract());
        this.m8t.SetFunction(this.OnBtnConfirmClick);
        this.f5C.RefreshSpeakerNameTextColor(this.GAf);
        this.LLM.LeftChatItem.RefreshSpeakerNameTextColor(this.GAf);
        this.MEf.InitView();
        this.LLM.RightChatItem.InitView();
        this.lqe.SetHelpBtnActive(!1);
        this.lqe.SetCloseCallBack(this.Jvt);
        this.GetExtendToggle(2).CanExecuteChange.Bind(() => 0 !== this.hfm);
        this.GetExtendToggle(3).CanExecuteChange.Bind(() => 1 !== this.hfm);
        this.GetExtendToggle(20).CanExecuteChange.Bind(() => 2 !== this.hfm);
        this.GetExtendToggle(21).CanExecuteChange.Bind(() => 3 !== this.hfm);
        var t = ModelManager_1.ModelManager.PhoneMsgModel;
        i = (this.OAf = t.CurrentUsingChatDialogId; this.GAf = t.CurrentUsingChatBgId; this.ILM = t.CurrentUsingChatThemeId; this.RLM = t.CurrentUsingChatCharmId; this.Flf(); this.Nlf(); this.bLM(); this.PLM(), 0 < this.Plf.length && this.Llf.RefreshByData(new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Plf)); this.Kev());
        i = (i || (this.MLM[0].Data.IsSelected = !0; this.TLM = 0; this.DLM()), ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(this.GAf));
        i && (this.SetTextureByPath(i.ChatBgPathBig; this.GetTexture(10)); this.LLM.SetChatBg(i.ChatBgPathBig));
        this.LLM.RefreshThemeId(t.CurrentUsingChatThemeId);
        this.GetItem(7).SetUIActive(!1);
        this.GetItem(6).SetUIActive(!1);
        this.C5C()
    }
    Kev()
    {
        return !!this.OpenParam && this.JumpToTargetById(Number(this.OpenParam))
    }
    JumpToTargetById(i)
    {
        if (!(isNaN(i) || i <= 0))
        {
            if (ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatDialogConfig(i))
            {
                var t = this.Plf.findIndex(t => t.GetDialogId() === i);
                if (0 <= t) return this.Qev(t), !0
            }
            if (ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(i))
            {
                t = this.Alf.findIndex(t => t.GetBgId() === i);
                if (0 <= t) return this.Xev(t), !0
            }
            if (ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(i))
            {
                t = this.MLM.findIndex(t => t.GetThemeId() === i);
                if (0 <= t) return this.GLM(t), !0
            }
            if (ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(i))
            {
                t = this.ELM.findIndex(t => t.GetCharmId() === i);
                if (0 <= t) return this.OLM(t), !0
            }
        }
        return !1
    }
    Qev(t)
    {
        0 === this.hfm || this.xlf();
        this.Yev(t)
    }
    Xev(t)
    {
        1 !== this.hfm && this.Blf();
        this.zev(t)
    }
    GLM(t)
    {
        2 !== this.hfm && this.DLM();
        this.qLM(t)
    }
    OLM(t)
    {
        3 !== this.hfm && this.ALM();
        this.FLM(t)
    }
    Yev(t)
    {
        t < 0 || t >= this.Plf.length || (0 <= this.S7f && this.S7f < this.Plf.length && (this.Plf[this.S7f].Data.IsSelected = !1; this.Llf.GetProxyByGridIndex(this.S7f)?.SetToggleState(!1)); this.S7f = t; this.OAf = this.Plf[t].GetDialogId(); this.Plf[t].Data.IsSelected = !0; this.Llf.GetProxyByGridIndex(t)?.SetToggleState(!0); this.C5C(); this.Olf())
    }
    zev(t)
    {
        t < 0 || t >= this.Alf.length || (0 <= this.M7f && this.M7f < this.Alf.length && (this.Alf[this.M7f].Data.IsSelected = !1; this.Llf.GetProxyByGridIndex(this.M7f)?.SetToggleState(!1)); this.M7f = t; this.GAf = this.Alf[t].GetBgId(); this.Alf[t].Data.IsSelected = !0; this.Llf.GetProxyByGridIndex(t)?.SetToggleState(!0); this.C5C(); this.WNe())
    }
    qLM(t)
    {
        t < 0 || t >= this.MLM.length || (0 <= this.TLM && this.TLM < this.MLM.length && (this.MLM[this.TLM].Data.IsSelected = !1; this.Llf.GetProxyByGridIndex(this.TLM)?.SetToggleState(!1)); this.TLM = t; this.ILM = this.MLM[t].GetThemeId(); this.MLM[t].Data.IsSelected = !0; this.Llf.GetProxyByGridIndex(t)?.SetToggleState(!0); this.C5C(); this.BLM())
    }
    FLM(t)
    {
        t < 0 || t >= this.ELM.length || (0 <= this.wLM && this.wLM < this.ELM.length && (this.ELM[this.wLM].Data.IsSelected = !1; this.Llf.GetProxyByGridIndex(this.wLM)?.SetToggleState(!1)); this.wLM = t; this.RLM = this.ELM[t].GetCharmId(); this.ELM[t].Data.IsSelected = !0; this.Llf.GetProxyByGridIndex(t)?.SetToggleState(!0); this.C5C(); this.kLM())
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmUpdate; this.RUp)
    }
    OnBeforeShow()
    {
        this.Flf();
        this.Nlf();
        this.bLM();
        this.PLM();
        this.klf(!1);
        this.C5C();
        this.BNe()
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmUpdate; this.RUp)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmRedDotUpdate; this.BNe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.uBf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnNameChange; this.XAt)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmRedDotUpdate; this.BNe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange; this.uBf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnNameChange; this.XAt)
    }
    dfm(t)
    {
        var i = this.GetExtendToggle(2);
        s = this.GetExtendToggle(3);
        e = this.GetExtendToggle(20);
        h = this.GetExtendToggle(21);
        switch (t)
        {
            case 0:
                this.GetItem(24).SetUIActive(!0);
                this.GetItem(25).SetUIActive(!1);
                var a = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Plf);
                this.Llf.RefreshByData(a);
                i.SetToggleState(1, !1);
                this.hfm = 0;
                s.SetToggleState(0, !1);
                e.SetToggleState(0, !1);
                h.SetToggleState(0, !1);
                this.Olf();
                break;
            case 1:
                this.GetItem(24).SetUIActive(!0);
                this.GetItem(25).SetUIActive(!1);
                a = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Alf);
                this.Llf.RefreshByData(a);
                s.SetToggleState(1, !1);
                this.hfm = 1;
                i.SetToggleState(0, !1);
                e.SetToggleState(0, !1);
                h.SetToggleState(0, !1);
                this.WNe();
                break;
            case 2:
                this.GetItem(24).SetUIActive(!1);
                this.GetItem(25).SetUIActive(!0);
                a = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.MLM);
                this.Llf.RefreshByData(a);
                e.SetToggleState(1, !1);
                this.hfm = 2;
                i.SetToggleState(0, !1);
                s.SetToggleState(0, !1);
                h.SetToggleState(0, !1);
                this.BLM();
                break;
            case 3:
                this.GetItem(24).SetUIActive(!1);
                this.GetItem(25).SetUIActive(!0);
                a = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.ELM);
                this.Llf.RefreshByData(a);
                h.SetToggleState(1, !1);
                this.hfm = 3;
                i.SetToggleState(0, !1);
                s.SetToggleState(0, !1);
                e.SetToggleState(0, !1);
                this.kLM()
        }
        this.C5C()
    }
    Flf()
    {
        this.Plf.length = 0;
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatDialogConfigList();
        if (t)
        {
            var i = [];
            s = [];
            for (const a of t)
            {
                var e = new PhoneSystemDefine_1.PhoneMsgDialogItemData;
                h = (e.DialogId = a.Id; e.IsUnlocked = ModelManager_1.ModelManager.PhoneMsgModel.IsChatDialogUnlocked(a.Id); e.IsUsing = ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatDialogId === a.Id; e.IsSelected = a.Id === this.OAf, new SettingViewLeftDialogItemData(e));
                h.OnToggleCallBack = this.qlf, (e.IsUsing ? this.Plf : e.IsUnlocked ? i : s).push(h)
            }
            this.qig(i);
            this.qig(s);
            this.Plf.push(...i);
            this.Plf.push(...s);
            this.S7f = this.Plf.findIndex(t => t.GetDialogId() === this.OAf)
        }
    }
    Nlf()
    {
        this.Alf.length = 0;
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatBgConfigList();
        if (t)
        {
            var i = [];
            s = [];
            for (const a of t)
            {
                var e = new PhoneSystemDefine_1.PhoneMsgBgItemData;
                h = (e.BgId = a.Id; e.IsUnlocked = ModelManager_1.ModelManager.PhoneMsgModel.IsChatBgUnlocked(a.Id); e.IsUsing = ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatBgId === a.Id; e.IsSelected = a.Id === this.GAf, new SettingViewLeftBgItemData(e));
                h.OnToggleCallBack = this.Glf, (e.IsUsing ? this.Alf : e.IsUnlocked ? i : s).push(h)
            }
            this.qig(i);
            this.qig(s);
            this.Alf.push(...i);
            this.Alf.push(...s);
            this.M7f = this.Alf.findIndex(t => t.GetBgId() === this.GAf)
        }
    }
    bLM()
    {
        this.MLM.length = 0;
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatThemeConfigList();
        if (t)
        {
            var i = [];
            s = [];
            for (const a of t)
            {
                var e = new PhoneSystemDefine_1.PhoneMsgThemeItemData;
                h = (e.ThemeId = a.Id; e.IsUnlocked = ModelManager_1.ModelManager.PhoneMsgModel.IsChatThemeUnlocked(a.Id); e.IsUsing = ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatThemeId === a.Id; e.IsSelected = a.Id === this.ILM, new SettingViewLeftThemeItemData(e));
                h.OnToggleCallBack = this.ULM, (e.IsUsing ? this.MLM : e.IsUnlocked ? i : s).push(h)
            }
            this.qig(i);
            this.qig(s);
            this.MLM.push(...i, ...s);
            this.TLM = this.MLM.findIndex(t => t.GetThemeId() === this.ILM)
        }
    }
    PLM()
    {
        this.ELM.length = 0;
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatCharmConfigList();
        if (t)
        {
            var i = [];
            s = [];
            for (const a of t)
            {
                var e = new PhoneSystemDefine_1.PhoneMsgCharmItemData;
                h = (e.CharmId = a.Id; e.IsUnlocked = ModelManager_1.ModelManager.PhoneMsgModel.IsChatCharmUnlocked(a.Id); e.IsUsing = ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatCharmId === a.Id; e.IsSelected = a.Id === this.RLM, new SettingViewLeftCharmItemData(e));
                h.OnToggleCallBack = this.xLM, (e.IsUsing ? this.ELM : e.IsUnlocked ? i : s).push(h)
            }
            this.qig(i);
            this.qig(s);
            this.ELM.push(...i, ...s);
            this.wLM = this.ELM.findIndex(t => t.GetCharmId() === this.RLM)
        }
    }
    qig(t)
    {
        t.sort((t, i) =>
        {
            t = t.Data?.GetConfig?.()?.SortId ?? 0;
            return (i.Data?.GetConfig?.()?.SortId ?? 0) - t
        })
    }
    Olf()
    {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatDialogConfig(this.OAf);
        t && (this.MEf.RefreshDialog(this.OAf); this.LLM.RightChatItem.RefreshDialog(this.OAf), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.Desc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12); t.GetWay))
    }
    WNe()
    {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(this.GAf);
        t && (this.SetTextureByPath(t.ChatBgPathBig; this.GetTexture(10)); this.LLM.SetChatBg(t.ChatBgPathBig), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.Desc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12); t.GetWay); this.f5C.RefreshSpeakerNameTextColor(this.GAf); this.MEf.RefreshSpeakerNameTextColor(this.GAf); this.LLM.LeftChatItem.RefreshSpeakerNameTextColor(this.GAf); this.LLM.RightChatItem.RefreshSpeakerNameTextColor(this.GAf))
    }
    BLM()
    {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(this.ILM);
        t && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.Desc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12); t.GetWay); this.LLM.RefreshThemeId(this.ILM); t = ModelManager_1.ModelManager.PhoneMsgModel.IsDefaultTheme(this.ILM); this.GetTexture(26)?.SetUIActive(t); this.GetTexture(27)?.SetUIActive(!t))
    }
    kLM()
    {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(this.RLM);
        t && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.Desc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12); t.GetWay); this.LLM.SetSpineByCharmId(this.RLM))
    }
    C5C()
    {
        let t = !1;
        i = !1;
        s = !1;
        e = void 0;
        var h;
        a = ModelManager_1.ModelManager.PhoneMsgModel;
        switch (this.hfm)
        {
            case 0:
                t = a.IsChatDialogUnlocked(this.OAf);
                e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatDialogConfig(this.OAf);
                i = t && a.CurrentUsingChatDialogId !== this.OAf;
                s = a.CurrentUsingChatDialogId === this.OAf;
                break;
            case 1:
                t = a.IsChatBgUnlocked(this.GAf);
                e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(this.GAf);
                i = t && a.CurrentUsingChatBgId !== this.GAf;
                s = a.CurrentUsingChatBgId === this.GAf;
                break;
            case 2:
                t = a.IsChatThemeUnlocked(this.ILM);
                e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatThemeConfig(this.ILM);
                i = t && a.CurrentUsingChatThemeId !== this.ILM;
                s = a.CurrentUsingChatThemeId === this.ILM;
                break;
            case 3:
                t = a.IsChatCharmUnlocked(this.RLM);
                e = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(this.RLM);
                i = t && a.CurrentUsingChatCharmId !== this.RLM;
                s = a.CurrentUsingChatCharmId === this.RLM
        }
        e && (h = e.ItemAccess && 0 < e.ItemAccess.length; this.GetItem(8).SetUIActive(!1); this.GetItem(15).SetUIActive(!1), t || !h ? (this.GetItem(8).SetUIActive(!0); this.m8t.SetEnableClick(i); this.m8t.SetLocalTextNew(s ? "Text_InUse_Text" : "ChatBubble_SettingUse")) : (this.GetItem(15).SetUIActive(!0); this.g5C.RefreshByGetWayId(e.ItemAccess[0])))
    }
}
exports.PhoneMsgSettingView = PhoneMsgSettingView;
class SettingPanelChatItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UITexture], [7, UE.UIItem], [8, UE.UIButtonComponent], [9, UE.UITexture], [10, UE.UISprite], [11, UE.UIText]]
    }
    RefreshSpeakerNameTextColor(t)
    {
        t = ModelManager_1.ModelManager.PhoneMsgModel.IsDefaultChatBg(t);
        this.GetText(2).SetUIActive(t);
        this.GetText(11).SetUIActive(!t)
    }
}
exports.SettingPanelChatItem = SettingPanelChatItem;
class SettingPanelChatRightItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.tbp = void 0;
        this.ibp = void 0;
        this.OnNameChange = () =>
        {
            var t = ModelManager_1.ModelManager.FunctionModel.GetPlayerName();
            t && (this.GetText(2).SetText(t); this.GetText(11).SetText(t))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UITexture], [7, UE.UIItem], [8, UE.UIButtonComponent], [9, UE.UITexture], [10, UE.UISprite], [11, UE.UIText], [21, UE.UIItem]]
    }
    InitView()
    {
        this.zlf()
    }
    zlf()
    {
        var t = ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId();
        t = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinIdByRoleId(t);
        t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t).RoleHeadIconCircle;
        i = ModelManager_1.ModelManager.FunctionModel.GetPlayerName();
        this.GetText(2).SetText(i);
        this.GetText(11).SetText(i);
        this.RefreshSpeakerNameTextColor(ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatBgId);
        this.SetTextureShowUntilLoaded(t; this.GetTexture(1))
    }
    RefreshSpeakerNameTextColor(t)
    {
        t = ModelManager_1.ModelManager.PhoneMsgModel.IsDefaultChatBg(t);
        this.GetText(2).SetUIActive(t);
        this.GetText(11).SetUIActive(!t)
    }
    RefreshDialog(t)
    {
        t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatDialogConfig(t);
        t && (this.SetSpriteByPath(t.BgPath; this.GetSprite(10), !1); this.rbp(t.SpineItemPath); this.GetText(4).SetColor(UE.Color.FromHex(t.TextColor)))
    }
    rbp(t)
    {
        var i = new UiAsyncTask_1.UiAsyncTask("SettingPanelChatRightItem.TryLoadDynamicDialogNode", async () =>
        {
            await this.j1y(t)
        });
        this.RunAsyncTask(i)
    }
    async j1y(t)
    {
        var i = this.GetItem(21);
        t ? (this.tbp && this.tbp.IsValid() && (UE.LGUIBPLibrary.DestroyActorWithHierarchy(this.tbp, !0); this.tbp = void 0); i.SetUIActive(!0); this.tbp = await LguiUtil_1.LguiUtil.LoadPrefabByAsync(t, i); this.tbp && this.tbp.IsValid() && ((t = this.tbp.K2_GetComponentsByClass(UE.UIItem.StaticClass())) && 0 < t.Num() && (t = t.Get(0); this.ibp = new LevelSequencePlayer_1.LevelSequencePlayer(t)); this.ibp?.PlayLevelSequenceByName("Idle"))) : i.SetUIActive(!1)
    }
}
exports.SettingPanelChatRightItem = SettingPanelChatRightItem;
class PhoneMsgDialogItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Hlf = void 0;
        this.tbp = void 0;
        this.ibp = void 0;
        this.OnToggleCallBack = void 0;
        this.RId = () =>
        {
            this.RefreshRedDot()
        };
        this.RefreshRedDot = () =>
        {
            this.GetItem(6).SetUIActive(this.Hlf?.IsHasRedDot() ?? !1)
        };
        this.kqe = () =>
        {
            this.OnToggleCallBack && this.OnToggleCallBack(this.GridIndex; this.Hlf);
            this.Hlf?.IsHasRedDot() && (ModelManager_1.ModelManager.PhoneMsgModel.RemoveChatShowRedDotById(this.Hlf.DialogId); this.GetItem(6).SetUIActive(!1))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UISprite], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmUpdate; this.RId)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmUpdate; this.RId)
    }
    Refresh(t)
    {
        var i;
        t && (this.Hlf = t; this.SetSpriteByPath(t.GetConfig().BgPath; this.GetSprite(1), !1); i = t.GetConfig().SpineItemPath; this.rbp(i); this.GetText(4).SetColor(UE.Color.FromHex(t.GetConfig().TextColor)); this.GetSprite(2).SetUIActive(t.IsUsing); this.GetItem(3).SetUIActive(!t.IsUnlocked); this.SetToggleState(t.IsSelected, !0); this.GetItem(6).SetUIActive(t.IsHasRedDot()))
    }
    rbp(t)
    {
        var i = new UiAsyncTask_1.UiAsyncTask("PhoneMsgDialogItem.TryLoadDynamicDialogNode", async () =>
        {
            await this.j1y(t)
        });
        this.RunAsyncTask(i)
    }
    async j1y(t)
    {
        var i = this.GetItem(5);
        i.SetUIActive(!1), t && (this.tbp && this.tbp.IsValid() && (UE.LGUIBPLibrary.DestroyActorWithHierarchy(this.tbp, !0); this.tbp = void 0); i.SetUIActive(!0); this.tbp = await LguiUtil_1.LguiUtil.LoadPrefabByAsync(t, i); this.tbp) && this.tbp.IsValid() && ((t = this.tbp.K2_GetComponentsByClass(UE.UIItem.StaticClass())) && 0 < t.Num() && (i = t.Get(0); this.ibp = new LevelSequencePlayer_1.LevelSequencePlayer(i)); this.ibp?.PlayLevelSequenceByName("Idle"))
    }
    HideRedDot()
    {
        this.GetItem(6).SetUIActive(!1)
    }
    SetToggleState(t; i = !1)
    {
        t = (this.Hlf.IsSelected = t) ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(t, void 0, i, i)
    }
}
exports.PhoneMsgDialogItem = PhoneMsgDialogItem;
class PhoneMsgBgItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.jlf = void 0;
        this.OnToggleCallBack = void 0;
        this.RId = () =>
        {
            this.RefreshRedDot()
        };
        this.RefreshRedDot = () =>
        {
            this.GetItem(5).SetUIActive(this.jlf?.IsHasRedDot() ?? !1)
        };
        this.kqe = () =>
        {
            this.OnToggleCallBack && this.OnToggleCallBack(this.GridIndex; this.jlf);
            this.jlf?.IsHasRedDot() && (ModelManager_1.ModelManager.PhoneMsgModel.RemoveChatShowRedDotById(this.jlf.BgId); this.GetItem(5).SetUIActive(!1))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmUpdate; this.RId)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmUpdate; this.RId)
    }
    Refresh(t)
    {
        t && (this.jlf = t; this.SetTextureByPath(t.GetConfig().ChatBgPathSmall; this.GetTexture(2)); this.GetSprite(3).SetUIActive(t.IsUsing); this.GetItem(4).SetUIActive(!t.IsUnlocked); this.SetToggleState(t.IsSelected, !0); this.GetItem(5).SetUIActive(t.IsHasRedDot()))
    }
    HideRedDot()
    {
        this.GetItem(5).SetUIActive(!1)
    }
    SetToggleState(t; i = !1)
    {
        t = (this.jlf.IsSelected = t) ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(t, void 0, i, i)
    }
    OnSelected()
    {
        this.SetToggleState(!0)
    }
    OnDeselected()
    {
        this.SetToggleState(!1)
    }
}
exports.PhoneMsgBgItem = PhoneMsgBgItem;
class PhoneMsgCharmItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.NLM = void 0;
        this.OnToggleCallBack = void 0;
        this.RId = () =>
        {
            this.RefreshRedDot()
        };
        this.RefreshRedDot = () =>
        {
            this.GetItem(5).SetUIActive(this.NLM?.IsHasRedDot() ?? !1)
        };
        this.kqe = () =>
        {
            this.OnToggleCallBack && this.NLM && this.OnToggleCallBack(this.GridIndex; this.NLM);
            this.NLM?.IsHasRedDot() && (ModelManager_1.ModelManager.PhoneMsgModel.RemoveChatShowRedDotById(this.NLM.CharmId); this.GetItem(5).SetUIActive(!1))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.kqe]]
    }
    OnStart()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmUpdate; this.RId)
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhoneMsgDialogBgThemeCharmUpdate; this.RId)
    }
    Refresh(t)
    {
        var i;
        t && (this.NLM = t, (i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(t.CharmId)) && this.SetTextureByPath(i.ChatCharmPathSmall; this.GetTexture(2)); this.GetSprite(3).SetUIActive(t.IsUsing); this.GetItem(4).SetUIActive(!t.IsUnlocked); this.GetItem(5).SetUIActive(t.IsHasRedDot()); this.SetToggleState(t.IsSelected, !0))
    }
    SetToggleState(t; i = !1)
    {
        this.NLM && (t = (this.NLM.IsSelected = t) ? 1 : 0; this.GetExtendToggle(0).SetToggleState(t, !1, i, i))
    }
    OnSelected()
    {
        this.SetToggleState(!0, !1)
    }
    OnDeselected()
    {
        this.SetToggleState(!1, !1)
    }
    RefreshSpeakerNameTextColor(t)
    {
        t = ModelManager_1.ModelManager.PhoneMsgModel.IsDefaultChatBg(t);
        this.GetText(2).SetUIActive(t);
        this.GetText(11)?.SetUIActive(!t)
    }
    HideRedDot()
    {
        this.GetItem(5).SetUIActive(!1)
    }
}
exports.PhoneMsgCharmItem = PhoneMsgCharmItem;
class SettingViewLeftDialogItemData
{
    constructor(t)
    {
        this.Data = void 0;
        this.OnToggleCallBack = void 0;
        this.Data = t
    }
    GetTemplateIndex()
    {
        return 1
    }
    CreateProxy()
    {
        var t = new PhoneMsgDialogItem;
        return t.OnToggleCallBack = this.OnToggleCallBack, t
    }
    GetDialogId()
    {
        return this.Data.DialogId
    }
}
exports.SettingViewLeftDialogItemData = SettingViewLeftDialogItemData;
class SettingViewLeftBgItemData
{
    constructor(t)
    {
        this.Data = void 0;
        this.Index = 0;
        this.OnToggleCallBack = void 0;
        this.Data = t
    }
    GetTemplateIndex()
    {
        return 0
    }
    CreateProxy()
    {
        var t = new PhoneMsgBgItem;
        return t.OnToggleCallBack = this.OnToggleCallBack, t
    }
    GetBgId()
    {
        return this.Data.BgId
    }
}
exports.SettingViewLeftBgItemData = SettingViewLeftBgItemData;
class SettingViewLeftThemeItemData
{
    constructor(t)
    {
        this.Data = void 0;
        this.Index = 0;
        this.OnToggleCallBack = void 0;
        this.Data = t
    }
    GetTemplateIndex()
    {
        return 2
    }
    CreateProxy()
    {
        var t = new PhoneMsgThemeItem_1.PhoneMsgThemeItem;
        return t.OnToggleCallBack = this.OnToggleCallBack, t
    }
    GetThemeId()
    {
        return this.Data.ThemeId
    }
}
exports.SettingViewLeftThemeItemData = SettingViewLeftThemeItemData;
class SettingViewLeftCharmItemData
{
    constructor(t)
    {
        this.Data = void 0;
        this.Index = 0;
        this.OnToggleCallBack = void 0;
        this.Data = t
    }
    GetTemplateIndex()
    {
        return 3
    }
    CreateProxy()
    {
        var t = new PhoneMsgCharmItem;
        return t.OnToggleCallBack = this.OnToggleCallBack, t
    }
    GetCharmId()
    {
        return this.Data.CharmId
    }
}
exports.SettingViewLeftCharmItemData = SettingViewLeftCharmItemData;
class GetLinkBtn extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.p5C = void 0;
        this.Lxt = () =>
        {
            this.p5C && this.p5C()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UISprite], [2, UE.UIText]];
        this.BtnBindInfo = [[0;
this.Lxt]]
    }
    RefreshByGetWayId(t)
    {
        var i = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(t);
        if (i)
        {
            switch (i.Type)
            {
                case 2:
                    this.GetButton(0).SetSelfInteractive(!0);
                    this.GetSprite(1).SetUIActive(!0);
                    break;
                case 1:
                    this.GetButton(0).SetSelfInteractive(!1);
                    this.GetSprite(1).SetUIActive(!1)
            }
            this.SetLinkText(i.Description);
            this.p5C = () =>
            {
                SkipTaskManager_1.SkipTaskManager.RunByConfigId(t)
            }
        }
    }
    SetLinkText(t)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t)
    }
}
exports.GetLinkBtn = GetLinkBtn;
//# sourceMappingURL=PhoneMsgSettingView.js.map

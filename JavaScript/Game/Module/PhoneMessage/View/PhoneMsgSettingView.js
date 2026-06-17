"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.GetLinkBtn = exports.SettingViewLeftBgItemData = exports.SettingViewLeftDialogItemData = exports
    .PhoneMsgBgItem = exports.PhoneMsgDialogItem = exports.SettingPanelChatRightItem = exports.SettingPanelChatItem =
    exports.PhoneMsgSettingView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager"),
    SyncGridProxyAbstract_1 = require("../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    MultiTemplateScrollView_1 = require("../../Util/ScrollView/MultiTemplateScrollView"),
    PhoneMsgController_1 = require("../PhoneMsgController"),
    PhoneSystemDefine_1 = require("../PhoneSystemDefine");
class PhoneMsgSettingView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.hfm = void 0, this.Llf = void 0, this.m8t = void 0, this
            .g5C = void 0, this.Plf = [], this.Alf = [], this.OAf = 0, this.S7f = -1, this.GAf = 0, this.M7f = -
            1, this.f5C = void 0, this.MEf = void 0, this.XAt = () => {
                this.MEf.OnNameChange()
            }, this.BNe = () => {
                var t = this.Plf.some(t => t.Data.IsHasRedDot()),
                    t = (this.GetItem(18)
                        .SetUIActive(t), this.Alf.some(t => t.Data.IsHasRedDot()));
                this.GetItem(19)
                    .SetUIActive(t)
            }, this.uBf = () => {
                this.Flf(), this.Nlf(), this.klf(!0), this.C5C()
            }, this.RUp = () => {
                this.Flf(), this.Nlf(), this.klf(!1), this.C5C()
            }, this.xlf = () => {
                0 !== this.hfm && this.dfm(0)
            }, this.Blf = () => {
                1 !== this.hfm && this.dfm(1)
            }, this.klf = (t = !0) => {
                switch (this.hfm) {
                    case 0:
                        if (t) this.Plf[0].Data.IsSelected = !0, this.S7f = 0;
                        else
                            for (let t = 0; t < this.Plf.length; t++) {
                                var i = this.Plf[t];
                                if (i.GetDialogId() === this.OAf) {
                                    i.Data.IsSelected = !0, this.S7f = t;
                                    break
                                }
                            }
                        var e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Plf);
                        this.Llf.RefreshByData(e);
                        break;
                    case 1:
                        if (t) this.Alf[0].Data.IsSelected = !0, this.M7f = 0;
                        else
                            for (let t = 0; t < this.Alf.length; t++) {
                                var s = this.Alf[t];
                                if (s.GetBgId() === this.GAf) {
                                    s.Data.IsSelected = !0, this.S7f = t;
                                    break
                                }
                            }
                        e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Alf);
                        this.Llf.RefreshByData(e)
                }
                this.f5C.RefreshSpeakerNameTextColor(), this.MEf.RefreshSpeakerNameTextColor()
            }, this.qlf = (t, i) => {
                if (0 <= this.S7f) {
                    var e = this.S7f;
                    this.Plf[e].Data.IsSelected = !1;
                    const s = this.Llf.GetProxyByGridIndex(e);
                    s?.SetToggleState(!1)
                }
                this.S7f = t, this.OAf = i.DialogId, i.IsSelected = !0;
                const s = this.Llf.GetProxyByGridIndex(t);
                s?.SetToggleState(!0), this.C5C(), this.Olf()
            }, this.Glf = (t, i) => {
                if (0 <= this.M7f) {
                    var e = this.M7f;
                    this.Alf[e].Data.IsSelected = !1;
                    const s = this.Llf.GetProxyByGridIndex(e);
                    s?.SetToggleState(!1)
                }
                this.M7f = t, this.GAf = i.BgId, i.IsSelected = !0;
                const s = this.Llf.GetProxyByGridIndex(t);
                s?.SetToggleState(!0), this.C5C(), this.WNe()
            }, this.OnBtnConfirmClick = () => {
                var t = ModelManager_1.ModelManager.PhoneMsgModel;
                let i = t.CurrentUsingChatDialogId,
                    e = t.CurrentUsingChatBgId;
                switch (this.hfm) {
                    case 0:
                        i = this.OAf;
                        break;
                    case 1:
                        e = this.GAf
                }
                PhoneMsgController_1.PhoneMsgController.SendChangeChatDialogAndBgRequest(i, e)
            }, this.Jvt = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIExtendToggle],
            [3, UE.UIExtendToggle],
            [4, UE.UIMultiTemplateScrollViewComponent],
            [5, UE.UIItem],
            [7, UE.UIItem],
            [6, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UITexture],
            [11, UE.UIText],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UITexture],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.xlf],
            [3, this.Blf]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.f5C = new SettingPanelChatItem, this.MEf =
            new SettingPanelChatRightItem, this.Llf = new MultiTemplateScrollView_1.MultiTemplateScrollView(this
                .GetMultiTemplateScrollViewComponent(4)), this.m8t = new ButtonItem_1.ButtonItem, this.g5C =
            new GetLinkBtn, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.f5C.CreateThenShowByActorAsync(this.GetItem(17)
                .GetOwner()), this.MEf.CreateThenShowByActorAsync(this.GetItem(13)
                .GetOwner()), this.m8t.CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner()), this.g5C.CreateThenShowByActorAsync(this.GetItem(16)
                .GetOwner())]), this.m8t.SetFunction(this.OnBtnConfirmClick), this.f5C
            .RefreshSpeakerNameTextColor(), this.MEf.InitView(), this.lqe.SetHelpBtnActive(!1), this.lqe
            .SetCloseCallBack(this.Jvt), this.GetExtendToggle(2)
            .CanExecuteChange.Bind(() => 0 !== this.hfm), this.GetExtendToggle(3)
            .CanExecuteChange.Bind(() => 1 !== this.hfm);
        var t = ModelManager_1.ModelManager.PhoneMsgModel,
            t = (this.OAf = t.CurrentUsingChatDialogId, this.GAf = t.CurrentUsingChatBgId, this.Flf(), this
            .Nlf(), this.Bz0()),
            t = (t || (this.Alf[0].Data.IsSelected = !0, this.Plf[0].Data.IsSelected = !0, this.S7f = 0, this
                .M7f = 0, this.xlf()), ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(this
                .GAf));
        t && this.SetTextureByPath(t.ChatBgPathBig, this.GetTexture(10)), this.GetItem(7)
            .SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.C5C()
    }
    Bz0() {
        if (this.OpenParam) {
            const i = Number(this.OpenParam);
            if (!(isNaN(i) || i <= 0)) {
                if (ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatDialogConfig(i)) {
                    var t = this.Plf.findIndex(t => t.GetDialogId() === i);
                    if (0 <= t) return this.kz0(t), !0
                }
                if (ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(i)) {
                    t = this.Alf.findIndex(t => t.GetBgId() === i);
                    if (0 <= t) return this.Gz0(t), !0
                }
            }
        }
        return !1
    }
    kz0(t) {
        0 === this.hfm || this.xlf(), this.qz0(t)
    }
    Gz0(t) {
        1 !== this.hfm && this.Blf(), this.Oz0(t)
    }
    qz0(t) {
        t < 0 || t >= this.Plf.length || (0 <= this.S7f && this.S7f < this.Plf.length && (this.Plf[this.S7f]
                .Data.IsSelected = !1, this.Llf.GetProxyByGridIndex(this.S7f)
                ?.SetToggleState(!1)), this.S7f = t, this.OAf = this.Plf[t].GetDialogId(), this.Plf[t].Data
            .IsSelected = !0, this.Llf.GetProxyByGridIndex(t)
            ?.SetToggleState(!0), this.C5C(), this.Olf())
    }
    Oz0(t) {
        t < 0 || t >= this.Alf.length || (0 <= this.M7f && this.M7f < this.Alf.length && (this.Alf[this.M7f]
                .Data.IsSelected = !1, this.Llf.GetProxyByGridIndex(this.M7f)
                ?.SetToggleState(!1)), this.M7f = t, this.GAf = this.Alf[t].GetBgId(), this.Alf[t].Data
            .IsSelected = !0, this.Llf.GetProxyByGridIndex(t)
            ?.SetToggleState(!0), this.C5C(), this.WNe())
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhoneMsgDialogAndBgUpdate, this.RUp)
    }
    OnBeforeShow() {
        this.BNe()
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhoneMsgDialogAndBgUpdate, this.RUp)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhoneMsgDialogAndBgRedDotUpdate, this.BNe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange, this.uBf),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnNameChange, this.XAt)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhoneMsgDialogAndBgRedDotUpdate, this.BNe),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange, this.uBf),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnNameChange, this.XAt)
    }
    dfm(t) {
        var i = this.GetExtendToggle(2),
            e = this.GetExtendToggle(3);
        switch (t) {
            case 0:
                var s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Plf);
                this.Llf.RefreshByData(s), i.SetToggleState(1, !1), this.hfm = 0, e.SetToggleState(0, !1), this
                    .Olf();
                break;
            case 1:
                s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Alf);
                this.Llf.RefreshByData(s), e.SetToggleState(1, !1), this.hfm = 1, i.SetToggleState(0, !1), this
                    .WNe()
        }
        this.C5C()
    }
    Flf() {
        this.Plf.length = 0;
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatDialogConfigList();
        if (t) {
            var i = [],
                e = [];
            for (const n of t) {
                var s = new PhoneSystemDefine_1.PhoneMsgDialogItemData,
                    h = (s.DialogId = n.Id, s.IsUnlocked = ModelManager_1.ModelManager.PhoneMsgModel
                        .IsChatDialogUnlocked(n.Id), s.IsUsing = ModelManager_1.ModelManager.PhoneMsgModel
                        .CurrentUsingChatDialogId === n.Id, s.IsSelected = !1,
                        new SettingViewLeftDialogItemData(s));
                h.OnToggleCallBack = this.qlf, (s.IsUsing ? this.Plf : s.IsUnlocked ? i : e)
                    .push(h)
            }
            this.qig(i), this.qig(e), this.Plf.push(...i), this.Plf.push(...e)
        }
    }
    Nlf() {
        this.Alf.length = 0;
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatBgConfigList();
        if (t) {
            var i = [],
                e = [];
            for (const n of t) {
                var s = new PhoneSystemDefine_1.PhoneMsgBgItemData,
                    h = (s.BgId = n.Id, s.IsUnlocked = ModelManager_1.ModelManager.PhoneMsgModel
                        .IsChatBgUnlocked(n.Id), s.IsUsing = ModelManager_1.ModelManager.PhoneMsgModel
                        .CurrentUsingChatBgId === n.Id, s.IsSelected = !1, new SettingViewLeftBgItemData(s));
                h.OnToggleCallBack = this.Glf, (s.IsUsing ? this.Alf : s.IsUnlocked ? i : e)
                    .push(h)
            }
            this.qig(i), this.qig(e), this.Alf.push(...i), this.Alf.push(...e)
        }
    }
    qig(t) {
        t.sort((t, i) => {
            t = t.Data?.GetConfig?.()
                ?.SortId ?? 0;
            return (i.Data?.GetConfig?.()
                ?.SortId ?? 0) - t
        })
    }
    Olf() {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatDialogConfig(this.OAf);
        t && (this.MEf.RefreshDialog(this.OAf), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.Name),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.Desc), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(12), t.GetWay))
    }
    WNe() {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(this.GAf);
        t && (this.SetTextureByPath(t.ChatBgPathBig, this.GetTexture(10)), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(9), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.Desc),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), t.GetWay), this.f5C
            .RefreshSpeakerNameTextColor(ModelManager_1.ModelManager.PhoneMsgModel.IsDefaultChatBg(this
                .GAf)), this.MEf.RefreshSpeakerNameTextColor(ModelManager_1.ModelManager.PhoneMsgModel
                .IsDefaultChatBg(this.GAf)))
    }
    C5C() {
        let t = !1,
            i = !1,
            e = !1,
            s = void 0;
        var h, n = ModelManager_1.ModelManager.PhoneMsgModel;
        switch (this.hfm) {
            case 0:
                t = n.IsChatDialogUnlocked(this.OAf), s = ConfigManager_1.ConfigManager.PhoneMsgConfig
                    .GetChatDialogConfig(this.OAf), i = t && n.CurrentUsingChatDialogId !== this.OAf, e = n
                    .CurrentUsingChatDialogId === this.OAf;
                break;
            case 1:
                t = n.IsChatBgUnlocked(this.GAf), s = ConfigManager_1.ConfigManager.PhoneMsgConfig
                    .GetChatBgConfig(this.GAf), i = t && n.CurrentUsingChatBgId !== this.GAf, e = n
                    .CurrentUsingChatBgId === this.GAf
        }
        s && (h = s.ItemAccess && 0 < s.ItemAccess.length, this.GetItem(8)
            .SetUIActive(!1), this.GetItem(15)
            .SetUIActive(!1), t || !h ? (this.GetItem(8)
                .SetUIActive(!0), this.m8t.SetEnableClick(i), this.m8t.SetLocalTextNew(e ?
                    "Text_InUse_Text" : "ChatBubble_SettingUse")) : (this.GetItem(15)
                .SetUIActive(!0), this.g5C.RefreshByGetWayId(s.ItemAccess[0])))
    }
}
exports.PhoneMsgSettingView = PhoneMsgSettingView;
class SettingPanelChatItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UITexture],
            [10, UE.UISprite],
            [11, UE.UIText]
        ]
    }
    RefreshSpeakerNameTextColor(t) {
        void 0 !== t ? (this.GetText(2)
            .SetUIActive(t), this.GetText(11)
            .SetUIActive(!t)) : (this.GetText(2)
            .SetUIActive(ModelManager_1.ModelManager.PhoneMsgModel.IsUsingDefaultChatBg), this.GetText(11)
            .SetUIActive(!ModelManager_1.ModelManager.PhoneMsgModel.IsUsingDefaultChatBg))
    }
}
exports.SettingPanelChatItem = SettingPanelChatItem;
class SettingPanelChatRightItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.tbp = void 0, this.ibp = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UITexture],
            [10, UE.UISprite],
            [11, UE.UIText],
            [21, UE.UIItem]
        ]
    }
    InitView() {
        this.zlf()
    }
    zlf() {
        var t = ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId(),
            t = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinIdByRoleId(t),
            t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t)
            .RoleHeadIconCircle,
            i = ModelManager_1.ModelManager.FunctionModel.GetPlayerName();
        this.GetText(2)
            .SetText(i), this.GetText(11)
            .SetText(i), this.RefreshSpeakerNameTextColor(), this.SetTextureShowUntilLoaded(t, this.GetTexture(
                1))
    }
    RefreshSpeakerNameTextColor(t) {
        void 0 !== t ? (this.GetText(2)
            .SetUIActive(t), this.GetText(11)
            .SetUIActive(!t)) : (this.GetText(2)
            .SetUIActive(ModelManager_1.ModelManager.PhoneMsgModel.IsUsingDefaultChatBg), this.GetText(11)
            .SetUIActive(!ModelManager_1.ModelManager.PhoneMsgModel.IsUsingDefaultChatBg))
    }
    OnNameChange() {
        var t = ModelManager_1.ModelManager.FunctionModel.GetPlayerName();
        t && (this.GetText(2)
            .SetText(t), this.GetText(11)
            .SetText(t))
    }
    RefreshDialog(t) {
        t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatDialogConfig(t);
        t && (this.SetSpriteByPath(t.BgPath, this.GetSprite(10), !1), this.rbp(t.SpineItemPath), this.GetText(4)
            .SetColor(UE.Color.FromHex(t.TextColor)))
    }
    async rbp(t) {
        var i = this.GetItem(21);
        i.SetUIActive(!1), t && (this.tbp && (this.tbp.K2_DestroyActor(), this.tbp = void 0), i.SetUIActive(!0),
            this.tbp = await LguiUtil_1.LguiUtil.LoadPrefabByAsync(t, i), (t = this.tbp
                .K2_GetComponentsByClass(UE.UIItem.StaticClass())) && 0 < t.Num() && (i = t.Get(0), this
                .ibp = new LevelSequencePlayer_1.LevelSequencePlayer(i)), this.ibp?.PlayLevelSequenceByName(
                "Idle"))
    }
}
exports.SettingPanelChatRightItem = SettingPanelChatRightItem;
class PhoneMsgDialogItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.Hlf = void 0, this.tbp = void 0, this.ibp = void 0, this.OnToggleCallBack =
            void 0, this.RId = () => {
                this.RefreshRedDot()
            }, this.kqe = () => {
                this.OnToggleCallBack && this.OnToggleCallBack(this.GridIndex, this.Hlf), this.Hlf
                ?.IsHasRedDot() && (ModelManager_1.ModelManager.PhoneMsgModel.RemoveChatShowRedDotById(this
                        .Hlf.DialogId), this.GetItem(6)
                    .SetUIActive(!1))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhoneMsgDialogAndBgUpdate, this.RId)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhoneMsgDialogAndBgUpdate, this.RId)
    }
    Refresh(t) {
        t && (this.Hlf = t, this.SetSpriteByPath(t.GetConfig()
                .BgPath, this.GetSprite(1), !1), this.rbp(t.GetConfig()
                .SpineItemPath), this.GetText(4)
            .SetColor(UE.Color.FromHex(t.GetConfig()
                .TextColor)), this.GetSprite(2)
            .SetUIActive(t.IsUsing), this.GetItem(3)
            .SetUIActive(!t.IsUnlocked), this.SetToggleState(t.IsSelected, !0), this.GetItem(6)
            .SetUIActive(t.IsHasRedDot()))
    }
    async rbp(t) {
        var i = this.GetItem(5);
        i.SetUIActive(!1), t && (this.tbp && (this.tbp.K2_DestroyActor(), this.tbp = void 0), i.SetUIActive(!0),
            this.tbp = await LguiUtil_1.LguiUtil.LoadPrefabByAsync(t, i), (t = this.tbp
                .K2_GetComponentsByClass(UE.UIItem.StaticClass())) && 0 < t.Num() && (i = t.Get(0), this
                .ibp = new LevelSequencePlayer_1.LevelSequencePlayer(i)), this.ibp?.PlayLevelSequenceByName(
                "Idle"))
    }
    RefreshRedDot() {
        this.GetItem(6)
            .SetUIActive(this.Hlf?.IsHasRedDot() ?? !1)
    }
    SetToggleState(t, i = !1) {
        t = (this.Hlf.IsSelected = t) ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(t, void 0, i, i)
    }
}
exports.PhoneMsgDialogItem = PhoneMsgDialogItem;
class PhoneMsgBgItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.jlf = void 0, this.OnToggleCallBack = void 0, this.RId = () => {
            this.RefreshRedDot()
        }, this.kqe = () => {
            this.OnToggleCallBack && this.OnToggleCallBack(this.GridIndex, this.jlf), this.jlf
            ?.IsHasRedDot() && (ModelManager_1.ModelManager.PhoneMsgModel.RemoveChatShowRedDotById(this
                    .jlf.BgId), this.GetItem(5)
                .SetUIActive(!1))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PhoneMsgDialogAndBgUpdate, this.RId)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PhoneMsgDialogAndBgUpdate, this.RId)
    }
    Refresh(t) {
        t && (this.jlf = t, this.SetTextureByPath(t.GetConfig()
                .ChatBgPathSmall, this.GetTexture(2)), this.GetSprite(3)
            .SetUIActive(t.IsUsing), this.GetItem(4)
            .SetUIActive(!t.IsUnlocked), this.SetToggleState(t.IsSelected, !0), this.GetItem(5)
            .SetUIActive(t.IsHasRedDot()))
    }
    RefreshRedDot() {
        this.GetItem(5)
            .SetUIActive(this.jlf?.IsHasRedDot() ?? !1)
    }
    SetToggleState(t, i = !1) {
        t = (this.jlf.IsSelected = t) ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(t, void 0, i, i)
    }
    OnSelected() {
        this.SetToggleState(!0)
    }
    OnDeselected() {
        this.SetToggleState(!1)
    }
}
exports.PhoneMsgBgItem = PhoneMsgBgItem;
class SettingViewLeftDialogItemData {
    constructor(t) {
        this.Data = void 0, this.OnToggleCallBack = void 0, this.Data = t
    }
    GetTemplateIndex() {
        return 1
    }
    CreateProxy() {
        var t = new PhoneMsgDialogItem;
        return t.OnToggleCallBack = this.OnToggleCallBack, t
    }
    GetDialogId() {
        return this.Data.DialogId
    }
}
exports.SettingViewLeftDialogItemData = SettingViewLeftDialogItemData;
class SettingViewLeftBgItemData {
    constructor(t) {
        this.Data = void 0, this.Index = 0, this.OnToggleCallBack = void 0, this.Data = t
    }
    GetTemplateIndex() {
        return 0
    }
    CreateProxy() {
        var t = new PhoneMsgBgItem;
        return t.OnToggleCallBack = this.OnToggleCallBack, t
    }
    GetBgId() {
        return this.Data.BgId
    }
}
exports.SettingViewLeftBgItemData = SettingViewLeftBgItemData;
class GetLinkBtn extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.p5C = void 0, this.Lxt = () => {
            this.p5C && this.p5C()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Lxt]
        ]
    }
    RefreshByGetWayId(t) {
        var i = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(t);
        if (i) {
            switch (i.Type) {
                case 2:
                    this.GetButton(0)
                        .SetSelfInteractive(!0), this.GetSprite(1)
                        .SetUIActive(!0);
                    break;
                case 1:
                    this.GetButton(0)
                        .SetSelfInteractive(!1), this.GetSprite(1)
                        .SetUIActive(!1)
            }
            this.SetLinkText(i.Description), this.p5C = () => {
                SkipTaskManager_1.SkipTaskManager.RunByConfigId(t)
            }
        }
    }
    SetLinkText(t) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t)
    }
}
exports.GetLinkBtn = GetLinkBtn;
//# sourceMappingURL=PhoneMsgSettingView.js.map

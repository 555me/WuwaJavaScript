"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SettingViewLeftBgItemData = exports.SettingViewLeftDialogItemData = exports.PhoneMsgBgItem = exports.PhoneMsgDialogItem = exports.RightChatItem = exports.PhoneMsgSettingView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    SyncGridProxyAbstract_1 = require("../../Util/Grid/SyncGridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    MultiTemplateScrollView_1 = require("../../Util/ScrollView/MultiTemplateScrollView"),
    PhoneMsgController_1 = require("../PhoneMsgController"),
    PhoneSystemDefine_1 = require("../PhoneSystemDefine");
class PhoneMsgSettingView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.hfm = void 0, this.Llf = void 0, this.m8t = void 0, this.Plf = [], this.Alf = [], this.OAf = 0, this.S7f = -1, this.GAf = 0, this.M7f = -1, this.MEf = void 0, this.XAt = () => {
            this.MEf.OnNameChange()
        }, this.uBf = () => {
            this.klf(), this.P7e()
        }, this.xlf = () => {
            0 !== this.hfm && this.dfm(0)
        }, this.Blf = () => {
            1 !== this.hfm && this.dfm(1)
        }, this.klf = () => {
            switch (this.hfm) {
                case 0:
                    this.Flf(), this.Plf[0].Data.IsSelected = !0, this.S7f = 0;
                    var t = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Plf);
                    this.Llf.RefreshByData(t);
                    break;
                case 1:
                    this.Nlf(), this.Alf[0].Data.IsSelected = !0, this.M7f = 0;
                    t = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Alf);
                    this.Llf.RefreshByData(t)
            }
        }, this.qlf = (t, i) => {
            if (0 <= this.S7f) {
                var e = this.S7f;
                this.Plf[e].Data.IsSelected = !1;
                const s = this.Llf.GetProxyByGridIndex(e);
                s?.SetToggleState(!1)
            }
            this.S7f = t, this.OAf = i.DialogId, i.IsSelected = !0;
            const s = this.Llf.GetProxyByGridIndex(t);
            s?.SetToggleState(!0), this.P7e(), this.Olf()
        }, this.Glf = (t, i) => {
            if (0 <= this.M7f) {
                var e = this.M7f;
                this.Alf[e].Data.IsSelected = !1;
                const s = this.Llf.GetProxyByGridIndex(e);
                s?.SetToggleState(!1)
            }
            this.M7f = t, this.GAf = i.BgId, i.IsSelected = !0;
            const s = this.Llf.GetProxyByGridIndex(t);
            s?.SetToggleState(!0), this.P7e(), this.WNe()
        }, this.OnBtnConfirmClick = () => {
            PhoneMsgController_1.PhoneMsgController.SendChangeChatDialogAndBgRequest(this.OAf, this.GAf)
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
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.xlf],
            [3, this.Blf]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.MEf = new RightChatItem, this.Llf = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(4)), this.m8t = new ButtonItem_1.ButtonItem, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.MEf.CreateThenShowByActorAsync(this.GetItem(13).GetOwner()), this.m8t.CreateThenShowByActorAsync(this.GetItem(8).GetOwner())]), this.m8t.SetFunction(this.OnBtnConfirmClick), this.MEf.InitView(), this.lqe.SetHelpBtnActive(!1), this.lqe.SetCloseCallBack(this.Jvt), this.GetExtendToggle(2).CanExecuteChange.Bind(() => 0 !== this.hfm), this.GetExtendToggle(3).CanExecuteChange.Bind(() => 1 !== this.hfm)
    }
    OnBeforeShow() {
        var t = ModelManager_1.ModelManager.PhoneMsgModel;
        this.OAf = t.CurrentUsingChatDialogId, this.GAf = t.CurrentUsingChatBgId, this.Flf(), this.Nlf(), this.Alf[0].Data.IsSelected = !0, this.Plf[0].Data.IsSelected = !0, this.S7f = 0, this.M7f = 0, this.Olf(), this.WNe(), this.xlf(), this.GetItem(7).SetUIActive(!1), this.GetItem(6).SetUIActive(!1), this.P7e()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatShowChange, this.uBf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnNameChange, this.XAt)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatShowChange, this.uBf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnNameChange, this.XAt)
    }
    dfm(t) {
        var i = this.GetExtendToggle(2),
            e = this.GetExtendToggle(3);
        switch (t) {
            case 0:
                var s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Plf);
                this.Llf.RefreshByData(s), i.SetToggleState(1, !1), this.hfm = 0, e.SetToggleState(0, !1), this.Olf();
                break;
            case 1:
                s = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Alf);
                this.Llf.RefreshByData(s), e.SetToggleState(1, !1), this.hfm = 1, i.SetToggleState(0, !1), this.WNe()
        }
        this.P7e()
    }
    Flf() {
        this.Plf.length = 0;
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetAllChatDialogConfigList();
        if (t) {
            var i = [],
                e = [];
            for (const r of t) {
                var s = new PhoneSystemDefine_1.PhoneMsgDialogItemData,
                    h = (s.DialogId = r.Id, s.IsUnlocked = ModelManager_1.ModelManager.PhoneMsgModel.IsChatDialogUnlocked(r.Id), s.IsUsing = ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatDialogId === r.Id, s.IsSelected = !1, new SettingViewLeftDialogItemData(s));
                h.OnToggleCallBack = this.qlf, (s.IsUsing ? this.Plf : s.IsUnlocked ? i : e).push(h)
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
            for (const r of t) {
                var s = new PhoneSystemDefine_1.PhoneMsgBgItemData,
                    h = (s.BgId = r.Id, s.IsUnlocked = ModelManager_1.ModelManager.PhoneMsgModel.IsChatBgUnlocked(r.Id), s.IsUsing = ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatBgId === r.Id, s.IsSelected = !1, new SettingViewLeftBgItemData(s));
                h.OnToggleCallBack = this.Glf, (s.IsUsing ? this.Alf : s.IsUnlocked ? i : e).push(h)
            }
            this.qig(i), this.qig(e), this.Alf.push(...i), this.Alf.push(...e)
        }
    }
    qig(t) {
        t.sort((t, i) => {
            t = t.Data?.GetConfig?.()?.SortId ?? 0;
            return (i.Data?.GetConfig?.()?.SortId ?? 0) - t
        })
    }
    Olf() {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatDialogConfig(this.OAf);
        t && (this.MEf.RefreshDialog(this.OAf), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.Desc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), t.GetWay))
    }
    WNe() {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatBgConfig(this.GAf);
        t && (this.SetTextureByPath(t.BgPath, this.GetTexture(10)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.Desc), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), t.GetWay))
    }
    P7e() {
        let t = !1,
            i = !1;
        var e = ModelManager_1.ModelManager.PhoneMsgModel;
        switch (this.hfm) {
            case 0:
                t = e.IsChatDialogUnlocked(this.OAf) && e.CurrentUsingChatDialogId !== this.OAf, i = e.CurrentUsingChatDialogId === this.OAf;
                break;
            case 1:
                t = e.IsChatBgUnlocked(this.GAf) && e.CurrentUsingChatBgId !== this.GAf, i = e.CurrentUsingChatBgId === this.GAf
        }
        this.m8t.SetEnableClick(t);
        var s = i ? "Text_InUse_Text" : "ChatBubble_SettingUse";
        this.m8t.SetLocalTextNew(s)
    }
}
exports.PhoneMsgSettingView = PhoneMsgSettingView;
class RightChatItem extends UiPanelBase_1.UiPanelBase {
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
            [10, UE.UISprite]
        ]
    }
    InitView() {
        this.zlf();
        var t = ModelManager_1.ModelManager.PhoneMsgModel.CurrentUsingChatDialogId;
        this.RefreshDialog(t)
    }
    zlf() {
        var t = ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId(),
            t = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinIdByRoleId(t),
            t = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(t).RoleHeadIconCircle,
            i = ModelManager_1.ModelManager.FunctionModel.GetPlayerName();
        this.GetText(2).SetText(i), this.SetTextureShowUntilLoaded(t, this.GetTexture(1))
    }
    OnNameChange() {
        var t = ModelManager_1.ModelManager.FunctionModel.GetPlayerName();
        t && this.GetText(2).SetText(t)
    }
    RefreshDialog(t) {
        t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatDialogConfig(t);
        t && this.SetSpriteByPath(t.BgPath, this.GetSprite(10), !1)
    }
}
exports.RightChatItem = RightChatItem;
class PhoneMsgDialogItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.Hlf = void 0, this.OnToggleCallBack = void 0, this.kqe = () => {
            this.OnToggleCallBack && this.OnToggleCallBack(this.GridIndex, this.Hlf)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(t) {
        t && (this.Hlf = t, this.SetSpriteByPath(t.GetConfig().BgPath, this.GetSprite(1), !1), this.GetSprite(2).SetUIActive(t.IsUsing), this.GetItem(3).SetUIActive(!t.IsUnlocked), this.SetToggleState(t.IsSelected, !0))
    }
    SetToggleState(t, i = !1) {
        t = (this.Hlf.IsSelected = t) ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(t, void 0, i, i)
    }
}
exports.PhoneMsgDialogItem = PhoneMsgDialogItem;
class PhoneMsgBgItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.jlf = void 0, this.OnToggleCallBack = void 0, this.kqe = () => {
            this.OnToggleCallBack && this.OnToggleCallBack(this.GridIndex, this.jlf)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(t) {
        t && (this.jlf = t, this.SetTextureByPath(t.GetConfig().ScrollViewBgPath, this.GetTexture(2)), this.GetSprite(3).SetUIActive(t.IsUsing), this.GetItem(4).SetUIActive(!t.IsUnlocked), this.SetToggleState(t.IsSelected, !0))
    }
    SetToggleState(t, i = !1) {
        t = (this.jlf.IsSelected = t) ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(t, void 0, i, i)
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
}
exports.SettingViewLeftBgItemData = SettingViewLeftBgItemData;
//# sourceMappingURL=PhoneMsgSettingView.js.map
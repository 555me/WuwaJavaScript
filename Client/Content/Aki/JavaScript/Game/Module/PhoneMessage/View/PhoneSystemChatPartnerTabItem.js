"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TogChatTalkItem = exports.TogChatPartner = exports.PhoneSystemChatPartnerTabItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    PhoneSystemDefine_1 = require("../PhoneSystemDefine");
class PhoneSystemChatPartnerTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.kaf = void 0, this.qaf = void 0, this.Mpf = void 0, this.Nji = void 0, this.Oaf = void 0, this.Hea = void 0, this.n0f = (t, e, i) => {
            this.Oaf && this.Oaf(e, i)
        }, this.Bpt = t => this.qaf.GetSelectedGridIndex() !== t, this.Gaf = () => {
            var t = new TogChatTalkItem;
            return t.SetOnTogClickCallBack(this.n0f), t.SetCanExecuteChange(this.Bpt), t
        }, this.OnClickThisItem = () => {
            this.Nji && this.Nji(this.GridIndex)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.kaf = new TogChatPartner, this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var t = [this.kaf.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())];
        await Promise.all(t), this.qaf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1), this.Gaf, void 0, !0)
    }
    OnBeforeShow() {
        this.Faf()
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0
    }
    SetToggleState(t) {
        var e = t ? 1 : 0;
        this.kaf.GetTogglePartner().SetToggleState(e), this.kaf.SetSelected(t)
    }
    OnSelected(t) {
        this.SetToggleState(!0), this.ExpandChatTabItem()
    }
    OnDeselected(t) {
        this.SetToggleState(!1), this.Faf()
    }
    DeselectAllChatTabItem() {
        this.qaf.DeselectCurrentGridProxy()
    }
    SetRefreshMainPanelFunc(t) {
        this.Oaf = t
    }
    async RefreshAsync(t, e, i) {
        this.kaf?.RefreshView(t.ChatPartnerId, e, i), this.kaf?.SetClickCallBack(this.OnClickThisItem);
        e = ModelManager_1.ModelManager.PhoneMsgModel.GetAllPhoneMsgShortMsgDataByChatPartnerId(t.ChatPartnerId);
        if (e) {
            this.Mpf = [];
            for (const h of e) {
                var s = new PhoneSystemDefine_1.ChatTalkTabItemData(h);
                this.Mpf.push(s)
            }
            await this.qaf?.RefreshByDataAsync(this.Mpf)
        }
    }
    SetClickCallBack(t) {
        this.Nji = t
    }
    ExpandChatTabItem() {
        this.qaf?.SetActive(!0), this.Hea?.StopSequenceByKey("Switch_In"), this.Hea?.PlayLevelSequenceByName("Switch_In")
    }
    Faf() {
        this.qaf?.SetActive(!1)
    }
    RefreshShowChatText(t) {
        t = this.qaf?.GetLayoutItemByKey(t);
        t && t.RefreshShowChatText()
    }
    GetKey(t, e) {
        return t.ChatPartnerId
    }
}
exports.PhoneSystemChatPartnerTabItem = PhoneSystemChatPartnerTabItem;
class TogChatPartner extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Vaf = void 0, this.lQf = 0, this.owf = !1, this.Toggle = void 0, this.Haf = () => {
            this.Vaf && this.Vaf()
        }, this.HandleSubItemSelected = (t, e) => {
            e === this.lQf ? this.SetSelectBgShow(!0) : this.SetSelectBgShow(!1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UISprite],
            [7, UE.UISprite],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Haf]
        ]
    }
    nwf(t) {
        this.owf || (RedDotController_1.RedDotController.BindRedDot("PhoneMsgChatPartnerRedDot", this.GetItem(3), void 0, t), RedDotController_1.RedDotController.BindRedDot("PhoneMsgChatPartnerRedDotGiftIcon", this.GetItem(5), void 0, t), this.owf = !0)
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatTabClick, this.HandleSubItemSelected)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatTabClick, this.HandleSubItemSelected), RedDotController_1.RedDotController.UnBindRedDot("PhoneMsgChatItemRedDot"), RedDotController_1.RedDotController.UnBindRedDot("PhoneMsgChatPartnerRedDotGiftIcon"), this.owf = !1
    }
    GetTogglePartner() {
        return this.GetExtendToggle(0)
    }
    RefreshView(t, e, i) {
        var s = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerConfig(t);
        s && (this.lQf = t, s.Icon && this.SetTextureByPath(s.Icon, this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), s.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), s.Name), this.nwf(t))
    }
    SetClickCallBack(t) {
        this.Vaf = t
    }
    SetSelected(t) {
        this.GetText(2).SetUIActive(!t), this.GetText(8).SetUIActive(t)
    }
    SetSelectBgShow(t) {
        this.GetSprite(7).SetUIActive(t)
    }
}
exports.TogChatPartner = TogChatPartner;
class TogChatTalkItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ShortMsgId = 0, this.jaf = void 0, this.x1_ = void 0, this.owf = !1, this.Hea = void 0, this.HandleSelected = (t, e) => {
            t === this.ShortMsgId ? this.OnSelected(!1) : this.OnDeselected(!1)
        }, this.HandleSetAsRead = t => {
            if (t === this.ShortMsgId) {
                var e = ModelManager_1.ModelManager.PhoneMsgModel.GetPhoneMsgShortMsgDataByShortMsgId(this.ShortMsgId),
                    i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(this.ShortMsgId);
                switch (i.FinallPopType) {
                    case 4:
                        3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i.QuestId) && this.mNf();
                        break;
                    case 6:
                        e.IsReceived && this.mNf();
                        break;
                    default:
                        this.mNf()
                }
            }
        }, this.Wpu = (t, e) => {
            var i;
            "Switch" === e && (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgFinishIconSel"), i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgFinishIconNml"), this.SetSpriteByPath(i, this.GetSprite(1), !1), this.SetSpriteByPath(e, this.GetSprite(2), !1))
        }, this.Haf = () => {
            var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(this.ShortMsgId);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhoneMsgChatTabClick, this.ShortMsgId, t.WhichChat)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Haf]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.GetExtendToggle(0).CanExecuteChange.Bind(() => !this.x1_ || this.x1_(this.GridIndex)), this.RootActor.OnSequencePlayEvent.Bind(this.Wpu), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgChatTabClick, this.HandleSelected), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgSetAsRead, this.HandleSetAsRead), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhoneMsgSetReceived, this.HandleSetAsRead), this.GetText(3).bGameRichText = !0
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0, this.RootActor.OnSequencePlayEvent.Unbind(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgChatTabClick, this.HandleSelected), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgSetAsRead, this.HandleSetAsRead), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhoneMsgSetReceived, this.HandleSetAsRead), RedDotController_1.RedDotController.UnBindRedDot("PhoneMsgChatItemRedDot"), this.owf = !1
    }
    nwf(t) {
        this.owf || (RedDotController_1.RedDotController.BindRedDot("PhoneMsgChatItemRedDot", this.GetItem(4), void 0, t), this.owf = !0)
    }
    mNf() {
        this.Hea?.StopSequenceByKey("Switch"), this.Hea?.PlayLevelSequenceByName("Switch")
    }
    swf() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgFinishIconSel"),
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("PhoneMsgFinishIconNml");
        this.SetSpriteByPath(e, this.GetSprite(1), !1), this.SetSpriteByPath(t, this.GetSprite(2), !1)
    }
    async RefreshAsync(t, e, i) {
        this.ShortMsgId = t.ShortMsgData.ShortMsgId, t.IsFinish ? this.swf() : (this.SetSpriteByPath(t.UnFinishIconNormal, this.GetSprite(1), !1), this.SetSpriteByPath(t.UnFinishIconSelect, this.GetSprite(2), !1)), this.RefreshShowChatText(), this.nwf(this.ShortMsgId)
    }
    RefreshShowChatText() {
        var t = ModelManager_1.ModelManager.PhoneMsgModel.GetLastChatTextByShortMsgId(this.ShortMsgId);
        this.GetText(3).SetText(t)
    }
    SetShowChatText(t) {
        this.GetText(3).SetText(t)
    }
    SetOnTogClickCallBack(t) {
        this.jaf = t
    }
    SetCanExecuteChange(t) {
        this.x1_ = t
    }
    SetToggleState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(t)
    }
    OnSelected(t) {
        this.jaf && this.jaf(this.GridIndex, this.ShortMsgId, this), this.SetToggleState(!0)
    }
    OnDeselected(t) {
        this.SetToggleState(!1)
    }
    GetKey(t, e) {
        return t.ShortMsgData?.ShortMsgId
    }
}
exports.TogChatTalkItem = TogChatTalkItem;
//# sourceMappingURL=PhoneSystemChatPartnerTabItem.js.map
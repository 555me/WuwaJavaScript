"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DeckBuilderCardInfoView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    DeckBuilderCardDetailPanel_1 = require("./DeckBuilderCardDetailPanel"),
    DeckBuilderCardInfoTabItem_1 = require("./DeckBuilderCardInfoTabItem"),
    DeckBuilderCardOutlookUnlockPanel_1 = require("./DeckBuilderCardOutlookUnlockPanel");
class TabData {
    constructor() {
        this.TabIndex = 0, this.TabNameTextId = "", this.Panel = void 0, this.SequencePlayer = void 0, this.OnShow =
            void 0
    }
}
class DeckBuilderCardInfoView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.TabItemDataList = void 0, this.TabDataList = void 0, this
            .DetailPanelData = void 0, this.OutlookUnlockPanelData = void 0, this.cs1 = void 0, this.Piu =
            void 0, this.B7t = void 0, this.lqe = void 0, this.Hwn = () => new DeckBuilderCardInfoTabItem_1
            .DeckBuilderCardInfoTabItem, this.XA1 = t => {
                this.Qou(t, !0)
            }, this.YA1 = () => {}, this.zA1 = () => {}, this.JA1 = () => {
                var t;
                this.Data && this.Data.CardList && void 0 !== this.Data.CurCardIndex && (t = 0 === this.Data
                    .CurCardIndex ? this.Data.CardList.length - 1 : this.Data.CurCardIndex - 1, this.Data
                    .CurCardIndex = t, this.RefreshView(), this.sFe())
            }, this.ZA1 = () => {
                var t;
                this.Data && this.Data.CardList && void 0 !== this.Data.CurCardIndex && (t = this.Data
                    .CurCardIndex === this.Data.CardList.length - 1 ? 0 : this.Data.CurCardIndex + 1, this
                    .Data.CurCardIndex = t, this.RefreshView(), this.sFe())
            }, this.AMo = () => {
                this.CloseMe()
            }, this.PV1 = t => {
                t === this.Data.CurCardId && this.RefreshView()
            }, this.xiu = t => {
                t === this.Data.CurCardId && this.RefreshView()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILayoutBase],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.JA1],
            [3, this.ZA1]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.OpenParam,
            i = (this.Data = t, this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetCloseCallBack(
                    this.AMo), ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t
                    .CurCardId)
                .ActivityId),
            i = ModelManager_1.ModelManager.PhantomArenaModel.IsNewPhantomArenaActivity(i),
            e = (this.cs1 = new DeckBuilderCardDetailPanel_1.DeckBuilderCardDetailPanel, this.cs1
                .IsNewPhantomArenaActivity = i, this.Piu = new DeckBuilderCardOutlookUnlockPanel_1
                .DeckBuilderCardOutlookUnlockPanel, this.B7t = new GenericLayout_1.GenericLayout(this
                    .GetLayoutBase(0), this.Hwn), this.TabDataList = [], new TabData);
        e.TabNameTextId = "PhantomBattle_1013", e.Panel = this.cs1, e.SequencePlayer = this.cs1, e.OnShow = this
            .YA1, this.TabDataList.push(e), t.NeedOutlookTab && ((e = new TabData)
                .TabNameTextId = "PhantomBattle_1014", e.Panel = this.Piu, e.SequencePlayer = this.Piu, e
                .OnShow = this.zA1, this.TabDataList.push(e)), this.TabItemDataList = new Array(this.TabDataList
                .length);
        for (let t = 0; t < this.TabDataList.length; t++) {
            var s = this.TabDataList[t],
                h = (s.TabIndex = t, new DeckBuilderCardInfoTabItem_1.DeckBuilderCardInfoTabItemData);
            h.TabIndex = t, h.TabNameTextId = s.TabNameTextId, h.OnSelect = this.XA1, this.TabItemDataList[t] =
                h
        }
        e = [], i ? e.push(this.cs1.CreateByResourceIdAsync("UiItem_CardDetailNew", this.GetItem(4))) : (e.push(
            this.cs1.CreateByResourceIdAsync("UiItem_CardDetail", this.GetItem(4))), e.push(this.Piu
            .CreateByResourceIdAsync("UiItem_CardLevelUp", this.GetItem(4)))), e.push(this.B7t
            .RefreshByDataAsync(this.TabItemDataList)), e.push(this.lqe.CreateThenShowByActorAsync(this
            .GetItem(1)
            .GetOwner())), await Promise.all(e), t.CurrencyId && await this.lqe.SetCurrencyItemList([t
            .CurrencyId
        ]), e = t.NeedOutlookTab;
        this.GetButton(2)
            .RootUIComp.SetUIActive(e), this.GetButton(3)
            .RootUIComp.SetUIActive(e), this.GetItem(5)
            ?.SetUIActive(!i)
    }
    OnStart() {
        this.RefreshView(), this.Qou(0, !1)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomArenaCardUnlock, this.PV1),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomArenaCardOutlookUnlock, this.xiu)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomArenaCardUnlock, this.PV1),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomArenaCardOutlookUnlock, this.xiu)
    }
    OnBeforeShow() {
        var t = this.Data.SelectedTabIndex;
        void 0 !== t && 0 <= t && this.TabDataList[t].SequencePlayer?.PlayShowSequence()
    }
    RefreshView() {
        if (this.Data) {
            let t = 0;
            this.Data.CardList && void 0 !== this.Data.CurCardIndex ? (e = this.Data.CardList[this.Data
                .CurCardIndex], t = e.CardId, this.Data.CurCardId = t) : t = this.Data.CurCardId;
            var i, e = {
                DeckInfo: this.Data.DeckInfo,
                CardItemData: ModelManager_1.ModelManager.PhantomArenaModel.GetDetailViewCardData(t),
                EntryIdList: ModelManager_1.ModelManager.PhantomArenaModel.GetDetailViewEntryData(t),
                DetailItemData: ModelManager_1.ModelManager.PhantomArenaModel.GetDetailViewDetailItemData(t,
                    this.Data.DeckInfo),
                IsCardUnlocked: ModelManager_1.ModelManager.PhantomArenaModel.IsCardUnlock(t)
            };
            this.Data.DeckInfo && (i = ConfigManager_1.ConfigManager.PhantomArenaConfig
                    .GetPhantomBattleCardConfig(t), e.CurrencyId = i.UnlockConsumeItems[0].ItemId, e
                    .UnlockCost = i.UnlockConsumeItems[0].Count, e.CardLimit = i.CardGroupNum), this.Data
                .AddCardToDeck && (e.AddCardToDeck = () => {
                    this.Data?.AddCardToDeck?.(t, 1)
                }), this.Data.RemoveCardFromDeck && (e.RemoveCardFromDeck = () => {
                    this.Data?.RemoveCardFromDeck?.(t, 1)
                }), this.DetailPanelData = e, this.cs1?.Refresh(e), this.Data.NeedOutlookTab && (i = {
                    CardId: t
                }, this.OutlookUnlockPanelData = i, this.Piu?.Refresh(i))
        }
    }
    Qou(t, i) {
        var e = this.Data.SelectedTabIndex,
            e = (void 0 !== e && 0 <= e && this.TabDataList[e].Panel?.SetActive(!1), this.Data
                .SelectedTabIndex = t, this.B7t?.SelectGridProxy(t), this.TabDataList[t]);
        e.Panel.SetActive(!0), e.OnShow?.(), i && e.SequencePlayer?.PlayShowSequence()
    }
    sFe() {
        void 0 !== this.Data.SelectedTabIndex && this.TabDataList[this.Data.SelectedTabIndex].SequencePlayer
            ?.PlaySwitchSequence()
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        return t && !(t.length <= 0) && "UnlockCard" === t[0] ? this.cs1?.GetGuideUiItemAndUiItemForShowEx(t) :
            void 0
    }
}
exports.DeckBuilderCardInfoView = DeckBuilderCardInfoView;
//# sourceMappingURL=DeckBuilderCardInfoView.js.map

"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaDeckBuilderTabView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LguiEventSystemManager_1 = require("../../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    UiLayer_1 = require("../../../../Ui/UiLayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    CommonInputViewController_1 = require("../../../Common/InputView/Controller/CommonInputViewController"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    DeckBuilderCardItem_1 = require("../../Common/CardItem/Item/DeckBuilderCardItem"),
    PhantomArenaController_1 = require("../../PhantomArenaController"),
    PhantomArenaDefine_1 = require("../../PhantomArenaDefine"),
    PhantomArenaChildViewBase_1 = require("../PhantomArenaChildViewBase"),
    DeckBuilderCardDetailTip_1 = require("./DeckBuilderCardDetailTip"),
    DeckBuilderDeckSlotsPanel_1 = require("./DeckBuilderDeckSlotsPanel"),
    DeckBuilderElementTabItem_1 = require("./DeckBuilderElementTabItem"),
    DeckBuilderSortFilterEntrance_1 = require("./DeckBuilderSortFilterEntrance");
class PhantomArenaDeckBuilderTabView extends PhantomArenaChildViewBase_1.PhantomArenaChildViewBase {
    constructor() {
        super(...arguments), this.LibraryCardDataMap = new Map, this.LibraryCardDataList = [], this
            .AllPageCardDataList = [], this.CurPageCardDataList = [], this.CurSelectedCardIndex = -1, this
            .CurPage = 0, this.MinPage = 0, this.MaxPage = 0, this.MaxCardCountPerPage = PhantomArenaDefine_1
            .CARD_COUNT_PER_PAGE, this.TabDataList = [], this.CurSelectedElementTabIndex = -1, this
            .CurCostFilter = 1, this.IncludeLockedCard = !1, this.CurSlotSortType = 1, this.IsAscending = !0,
            this.DeckInfo = void 0, this.NV1 = void 0, this.CardLayout = void 0, this.ShowLockedSwitchItem =
            void 0, this.SlotSortEntrance = void 0, this.CardFilterEntrance = void 0, this.DeckSlotsPanel =
            void 0, this.kgf = void 0, this.jV1 = e => {
                var t = {
                    CurCardId: e,
                    CardList: this.AllPageCardDataList,
                    DeckInfo: this.DeckInfo,
                    AddCardToDeck: this.AddCardToDeck,
                    RemoveCardFromDeck: this.RemoveCardSlotByCardId,
                    CurCardIndex: this.AllPageCardDataList.findIndex(t => t.CardId === e),
                    CurrencyId: ModelManager_1.ModelManager.PhantomArenaModel.GetDustItemId(this
                        .ActivityId),
                    SelectedTabIndex: 0,
                    NeedOutlookTab: !0
                };
                UiManager_1.UiManager.OpenView("DeckBuilderCardInfoView", t)
            }, this.AddCardToDeck = (e, t = 1) => {
                var i, s, h, r;
                this.DeckInfo && (i = this.AllPageCardDataList.find(t => t.CardId === e)) && (i.IsLocked ?
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                    "PhantomBattle_1071") : (r = this.DeckInfo.GetCardCount(i.CardId), t = {
                        CardId: i.CardId,
                        Cost: i.Cost,
                        Element: i.Element,
                        MaxCount: i.MaxCount,
                        AddCount: t,
                        CardType: i.CardType
                    }, 0 === (t = this.DeckInfo.AddCard(t)) ? (PhantomArenaController_1
                        .PhantomArenaController.RequestCheckCardSkillUnlock(this.DeckInfo, this.EYm),
                        s = this.LibraryCardDataMap.get(i.CardId), h = this.DeckInfo.GetCardCount(i
                            .CardId), s.LeftCount = s.MaxCount - h, this.CardLayout?.GetLayoutItemByKey(
                            s.CardId)
                        ?.RefreshLeftCount(), h = 0 === r ? i.CardId : void 0, s.Cost ===
                        ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomArenaCardCoreCost() ?
                        (this.DeckSlotsPanel.RefreshCoreCardSlot(h), this.DeckSlotsPanel
                            ?.SwitchMaskState(1)) : (this.DeckSlotsPanel.RefreshNormalCardSlot(h, !0, i
                            .CardId), this.DeckSlotsPanel?.SwitchMaskState(2)), this.DeckSlotsPanel
                        .RefreshCardSlotElements(), this.Fau(), this.RefreshElementTab(), this
                        .RefreshFullTip()) : (r = PhantomArenaDefine_1.addCardFailedResultToTipTextId[
                        t]) && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(r)))
            }, this.RemoveCardSlotByCardId = (t, e = 1) => {
                this.DeckInfo && (this.DeckInfo.RemoveCard({
                    CardId: t,
                    RemoveCount: e
                }) ? (PhantomArenaController_1.PhantomArenaController.RequestCheckCardSkillUnlock(this
                        .DeckInfo, this.EYm), e = this.LibraryCardDataMap.get(t), t = this.DeckInfo
                    .GetCardCount(t), e.LeftCount = e.MaxCount - t, this.CardLayout?.GetLayoutItemByKey(
                        e.CardId)
                    ?.RefreshLeftCount(), e.Cost === ConfigManager_1.ConfigManager.PhantomArenaConfig
                    .GetPhantomArenaCardCoreCost() ? this.DeckSlotsPanel.RefreshCoreCardSlot() : 3 === e
                    .CardType ? this.DeckSlotsPanel.RefreshFieldCardSlot() : this.DeckSlotsPanel
                    .RefreshNormalCardSlot(void 0, !0), this.DeckSlotsPanel.RefreshCardSlotElements(),
                    this.RefreshElementTab(), this.Fau(), this.RefreshFullTip()) : Log_1.Log
                .CheckError() && Log_1.Log.Error("PhantomArena", 43, "移除卡牌异常"))
            }, this.QV1 = t => {
                this.KV1(t), this.XV1(), this.YV1(), this.zV1(), this.JV1(), this.RefreshFullTip()
            }, this.EYm = t => {
                this.DeckSlotsPanel?.RefreshFieldCardEffectUnlock(t)
            }, this.ZV1 = () => {
                var t = new DeckBuilderElementTabItem_1.DeckBuilderElementTabItem;
                return t.OnToggleSelect = this.QV1, t
            }, this.Y5i = () => {
                var t = new DeckBuilderCardItem_1.DeckBuilderCardItem;
                return t.IsNewPhantomArenaActivity = ModelManager_1.ModelManager.PhantomArenaModel
                    .IsNewPhantomArenaActivity(this.ActivityId), t
            }, this.t61 = t => {
                t = t.GetData();
                t && this.RemoveCardSlotByCardId(t.CardId)
            }, this.Nzm = t => {
                var t = t.GetData();
                t && (t = {
                    CurCardId: t.CardId,
                    DeckInfo: this.DeckInfo,
                    AddCardToDeck: this.AddCardToDeck,
                    RemoveCardFromDeck: this.RemoveCardSlotByCardId,
                    CurrencyId: ModelManager_1.ModelManager.PhantomArenaModel.GetDustItemId(this
                        .ActivityId),
                    NeedOutlookTab: !0
                }, UiManager_1.UiManager.OpenView("DeckBuilderCardInfoView", t))
            }, this.Vzm = (t, e) => {
                var i;
                (-1 === e || ((i = this.GetItem(17))
                    .bIsUIActive || (this.T7i(), i.SetUIActive(!0)), this.GetSprite(18)
                    ?.SetFillAmount(e), 1 <= e)) && this.Nzm(t)
            }, this.Hzm = () => {
                this.GetItem(17)
                    ?.SetUIActive(!1)
            }, this.i61 = t => !1, this.gYm = t => !1, this.ibu = t => {
                t = t.GetData();
                t && this.RemoveCardSlotByCardId(t.CardId)
            }, this.KTu = t => !1, this.s61 = () => {
                0 !== this.MaxPage && (this.CurPage === this.MinPage ? this.CurPage = this.MaxPage : this
                    .CurPage--, this.YV1(), this.zV1(), this.JV1())
            }, this.a61 = () => {
                0 !== this.MaxPage && (this.CurPage === this.MaxPage ? this.CurPage = this.MinPage : this
                    .CurPage++, this.YV1(), this.zV1(), this.JV1())
            }, this.h61 = () => {
                var t;
                this.DeckInfo && 0 !== this.DeckInfo.GetTotalCardCount() ? (t = {
                        EnabledElementSet: new Set(this.DeckInfo.GetElementSetWithPhysical()),
                        DeleteFunc: t => {
                            this.RemoveCardSlotByElements(t)
                        }
                    }, UiManager_1.UiManager.OpenView("DeckBuilderCardDeleteView", t)) :
                    ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                        "PhantomBattle_Delect_Empty")
            }, this.l61 = t => {
                this.IncludeLockedCard = 1 === t, this.XV1(), this.YV1(), this.zV1(), this.JV1()
            }, this._61 = t => {
                this.CurCostFilter = t, this.XV1(), this.YV1(), this.zV1(), this.JV1()
            }, this.u61 = (t, e) => {
                this.CurSlotSortType = t, this.IsAscending = e, this.DeckSlotsPanel?.RefreshBySortContext({
                    SortType: t,
                    IsAscending: e
                })
            }, this.PV1 = t => {
                var e = this.LibraryCardDataMap.get(t);
                e && (e.IsLocked = !1, this.PBu(e), this.CardLayout?.GetLayoutItemByKey(t)
                    ?.Refresh(e))
            }, this.xiu = t => {
                var e = this.LibraryCardDataMap.get(t);
                e && (e.OutlookUnlocked = !0, this.PBu(e), this.CardLayout?.GetLayoutItemByKey(t)
                    ?.Refresh(e), this.DeckSlotsPanel?.RefreshOutlookByCardId(t))
            }, this.YOu = t => {
                this.DeckSlotsPanel?.GamepadTriggerDeckBuilderCardInfoView(t)
            }, this.A81 = () => {
                this.DeckInfo && this.Efu()
            }, this.Efu = () => {
                var t, e;
                this.DeckInfo && (this.DeckInfo.GetDeckServerId() < 0 ? PhantomArenaController_1
                    .PhantomArenaController.CardGroupAddRequest(this.DeckInfo.GetName(), this.DeckInfo
                        .CoverToCardIdList(), this.ActivityId, () => {
                            this.ViewModel?.UpdateEditableDeckList(), this.DeckInfo && this.ViewModel
                                .ReportDeckCreate(this.DeckInfo), this.CloseMe()
                        }) : (t = this.DeckInfo.GetDeckServerId(), e = this.DeckInfo.CoverToCardIdList(),
                        PhantomArenaController_1.PhantomArenaController.CardGroupUpdateRequest(t, e, this
                            .ActivityId, () => {
                                this.ViewModel?.UpdateEditableDeckList(), this.DeckInfo && this.ViewModel
                                    .ReportDeckCover(this.DeckInfo), this.CloseMe()
                            })))
            }, this.AMo = () => {
                var t, e;
                this.ViewModel && (this.ViewModel?.CheckCurEditDeckHasChange() ? ((t = new ConfirmBoxDefine_1
                        .ConfirmBoxDataNew(314))
                    .FunctionMap.set(1, () => {
                        this.CloseMe()
                    }), t.FunctionMap.set(2, () => {
                        this.A81()
                    }), t.IsEscViewTriggerCallBack = !1, e = ModelManager_1.ModelManager
                    .PhantomArenaModel.IsNewPhantomArenaActivity(this.ActivityId),
                    PhantomArenaController_1.PhantomArenaController.OpenPhantomArenaConfirmBoxView(t, e)
                    ) : this.CloseMe())
            }, this.TK1 = () => {
                var t = StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                    "PhantomBattle_1077"));
                CommonInputViewController_1.CommonInputViewController.OpenSetPhantomArenaDeckName(t,
            async t => {
                    var e = this.DeckInfo?.GetDeckServerId() ?? -1;
                    return e < 0 ? (this.DeckInfo?.SetDeckName(t), this.DeckSlotsPanel
                        .RefreshNameText(), Protocol_1.Aki.Protocol.Q4n.KRs) : ((e =
                            await PhantomArenaController_1.PhantomArenaController
                            .CardGroupNameRequest(t, e, this.ActivityId)) === Protocol_1.Aki
                        .Protocol.Q4n.KRs && (this.DeckInfo?.SetDeckName(t), this.DeckSlotsPanel
                            .RefreshNameText()), e)
                }, this.DeckInfo?.GetName() ?? "")
            }, this.qgf = t => {
                this.kgf && (this.kgf.IsMouseInSlotItem = !0, this.kgf.RefreshCard(t), this.kgf.SetUiActive(!0))
            }, this.Ogf = () => {
                this.kgf && (this.kgf.IsMouseInSlotItem = !1, TimerSystem_1.GameplayTimerSystem.Delay(() => {
                    this.kgf && this.kgf.AddTimer()
                }, 500))
            }, this.RK1 = () => {
                var t = {
                    ActivityId: this.ActivityId,
                    ConfirmCallback: t => {
                        let e = !1;
                        for (const i of t.GetCardSlotList())
                            if (!ModelManager_1.ModelManager.PhantomArenaModel.IsCardUnlock(i.CardId)) {
                                e = !0;
                                break
                            } e && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                                "PhantomBattle_1080"), this.tY1(t), this.ViewModel
                            .RecordQuicklyBuildClick(t.GetDeckConfigId())
                    }
                };
                UiManager_1.UiManager.OpenView("DeckBuilderQuicklyBuildView", t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UILayoutBase],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [9, UE.UIItem],
            [10, UE.UIButtonComponent],
            [11, UE.UIButtonComponent],
            [12, UE.UIItem],
            [13, UE.UIButtonComponent],
            [14, UE.UIButtonComponent],
            [15, UE.UIText],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UISprite],
            [19, UE.UIItem]
        ], this.BtnBindInfo = [
            [7, this.s61],
            [8, this.a61],
            [10, this.RK1],
            [11, this.A81],
            [13, this.TK1],
            [14, this.h61]
        ]
    }
    async OnBeforeStartAsync() {
        this.CurSelectedElementTabIndex = 0, this.IncludeLockedCard = !1, this.TabDataList = this.c61(), this
            .NV1 = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(1)
                .GetOwner(), this.ZV1), this.CardLayout = new GenericLayout_1.GenericLayout(this.GetLayoutBase(
                2), this.Y5i, void 0, !0, !1), this.CardFilterEntrance = new DeckBuilderSortFilterEntrance_1
            .DeckBuilderSortFilterEntrance(!0), this.SlotSortEntrance = new DeckBuilderSortFilterEntrance_1
            .DeckBuilderSortFilterEntrance(!1), this.DeckSlotsPanel = new DeckBuilderDeckSlotsPanel_1
            .DeckBuilderDeckSlotsPanel, this.kgf = new DeckBuilderCardDetailTip_1.DeckBuilderCardDetailTip,
            await Promise.all([this.NV1.RefreshByDataAsync(this.TabDataList), this.CardFilterEntrance
                .CreateThenShowByActorAsync(this.GetItem(4)
                    .GetOwner()), this.SlotSortEntrance.CreateThenShowByActorAsync(this.GetItem(9)
                    .GetOwner()), this.DeckSlotsPanel.CreateThenShowByActorAsync(this.GetItem(12)
                    .GetOwner()), this.kgf.CreateByResourceIdAsync("NewPnlCardTips", this.GetItem(19))
            ]), this.CardFilterEntrance.OnResultCallBack = this._61, this.SlotSortEntrance.OnResultCallBack =
            this.u61
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomArenaCardUnlock, this.PV1),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhantomArenaCardOutlookUnlock, this.xiu),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.GamepadTriggerCardInfo, this.YOu)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomArenaCardUnlock, this.PV1),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhantomArenaCardOutlookUnlock, this
            .xiu), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.GamepadTriggerCardInfo, this.YOu)
    }
    async OnBeforeShowAsyncImplement() {
        this.ViewModel.SetViewTitle?.("PhantomArenaDeckOverviewTabView_Name"), this.ViewModel.SetViewHelpId?.(
                336), this.ViewModel.SetViewHelpBtnActive?.(!0), this.ViewModel.SetViewIcon?.(
                "SP_IconSoundRemnantArena3"), this.DeckInfo = this.ViewModel?.GetCurEditDeck(), this.DeckInfo ?
            (this.Pj1(), this.ShowLockedSwitchItem = this.ViewModel?.GetSwitchItem(), this.ShowLockedSwitchItem
                ?.SetActive(!0), this.ShowLockedSwitchItem?.SetToggleState(!1), this.ShowLockedSwitchItem
                ?.SetOnStateChangedCallback(this.l61), this.DeckSlotsPanel?.SetMaskAreaEnabled(1, !1), this
                .DeckSlotsPanel?.SetMaskAreaEnabled(2, !1), this.d61(), this.KV1(0), this.XV1(), this.YV1(),
                this.zV1(), await this.ABu(!1), this.LK1(), this.RefreshElementTab(), this.RefreshFullTip(),
                this.f61(), this.g61()) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 43,
                "当前编辑卡组不存在")
    }
    async OnPlayingShowSequenceAsync() {
        this.CardLayout?.PlayGridAnim()
    }
    async OnPlayingStartSequenceAsync() {
        this.CardLayout?.PlayGridAnim()
    }
    OnBeforeHide() {
        this.xj1(), this.ShowLockedSwitchItem?.SetActive(!1), this.ShowLockedSwitchItem
            ?.SetOnStateChangedCallback(void 0)
    }
    c61() {
        var t = [];
        for (const i of [0, 1, 2, 3, 4, 5, 6]) {
            var e = this.C61(i);
            t.push(e)
        }
        return t
    }
    C61(t) {
        let e = void 0;
        var i;
        return e = 0 === t ? {
            TabType: 0,
            TabTexturePath: PhantomArenaDefine_1.CARD_ALL_ELEMENT_TAB_ICON_PATH,
            TabElementColor: PhantomArenaDefine_1.CARD_ALL_ELEMENT_TAB_COLOR,
            ShowRedDot: !1,
            IsDisable: !1,
            IsArrivedMax: !1
        } : (i = PhantomArenaDefine_1.cardTabTypeToElementConfigId[t], {
            TabType: t,
            TabTexturePath: (t = ConfigManager_1.ConfigManager.PhantomArenaConfig
                    .GetPhantomBattleElementConfig(i))
                .TabIcon,
            TabElementColor: t.TabElementColor,
            ShowRedDot: !1,
            IsDisable: !1,
            IsArrivedMax: !1
        })
    }
    d61() {
        var t, e, i, s, h;
        this.LibraryCardDataList.length = 0, this.LibraryCardDataMap.clear();
        for (const r of ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardByActivityId(this
                .ActivityId)) r.IsNpcCard || (t = r.Id, h = r.Element, e = r.InitAttack, s = (i = r
            .CardGroupNum) - this.DeckInfo.GetCardCount(t), h = {
            CardId: t,
            CardFaceTexturePath: r.CardFaceTexture,
            Cost: r.Cost,
            Element: h,
            Attack: e.get(Protocol_1.Aki.Protocol.GC1.Proto_AttackAbility) ?? 0,
            Life: e.get(Protocol_1.Aki.Protocol.GC1.Proto_LifeAbility) ?? 0,
            IsLocked: !ModelManager_1.ModelManager.PhantomArenaModel.IsCardUnlock(t),
            LeftCount: s,
            MaxCount: i,
            AddCardToDeck: this.AddCardToDeck,
            DeckInfo: this.DeckInfo,
            OpenCardInfoView: this.jV1,
            CardSpineData: ModelManager_1.ModelManager.PhantomArenaModel.CreateCardSpineData(t),
            OutlookUnlocked: ModelManager_1.ModelManager.PhantomArenaModel.IsCardOutlookUnlock(t),
            CardFaceType: ModelManager_1.ModelManager.PhantomArenaModel.GetCardFaceType(t),
            Disabled: !1,
            IsAllInDeck: !1,
            CardType: r.Type
        }, this.PBu(h), this.LibraryCardDataList.push(h), this.LibraryCardDataMap.set(t, h));
        this.LibraryCardDataList.sort(PhantomArenaDefine_1.cardSlotDefaultSortFunc)
    }
    XV1() {
        var t = {
                CostFilter: this.CurCostFilter,
                ElementFilter: this.TabDataList[this.CurSelectedElementTabIndex].TabType,
                IncludeLocked: this.IncludeLockedCard
            },
            t = (this.AllPageCardDataList = ModelManager_1.ModelManager.PhantomArenaModel.FilterCardList(this
                .LibraryCardDataList, t), Math.ceil(this.AllPageCardDataList.length / this
                .MaxCardCountPerPage));
        this.MaxPage = t, this.MinPage = Math.min(this.MaxPage, 1), this.CurPage = this.MinPage
    }
    YV1() {
        this.CurPageCardDataList = this.AllPageCardDataList.slice((this.CurPage - 1) * this.MaxCardCountPerPage,
            this.CurPage * this.MaxCardCountPerPage)
    }
    zV1() {
        this.GetText(6)
            .SetText(this.CurPage + "/" + this.MaxPage)
    }
    JV1() {
        var t = 0 === this.CurPageCardDataList.length;
        this.CardLayout.RefreshByData(this.CurPageCardDataList, void 0, !0), this.GetItem(5)
            .SetUIActive(t)
    }
    async ABu(t) {
        var e = 0 === this.CurPageCardDataList.length;
        await this.CardLayout.RefreshByDataAsync(this.CurPageCardDataList, t), this.GetItem(5)
            .SetUIActive(e)
    }
    p61() {
        for (const t of this.LibraryCardDataList) t.LeftCount = t.MaxCount - this.DeckInfo.GetCardCount(t
                .CardId), this.CardLayout?.GetLayoutItemByKey(t.CardId)
            ?.RefreshLeftCount()
    }
    PBu(t) {
        t.IsAllInDeck = 0 === t.LeftCount;
        var e = {
            CardId: t.CardId,
            Cost: t.Cost,
            Element: t.Element,
            MaxCount: t.MaxCount,
            AddCount: 1,
            CardType: t.CardType
        };
        t.Disabled = 0 !== this.DeckInfo.CheckCanAddCard(e)
    }
    Fau() {
        for (const e of this.LibraryCardDataList) {
            this.PBu(e);
            var t = this.CardLayout?.GetLayoutItemByKey(e.CardId);
            t && (t.RefreshAllInDeckComponent(), t.RefreshDisabledComponent())
        }
    }
    LK1(t = !0) {
        t = {
            DeckInfo: this.DeckInfo,
            SlotLongPressStartTime: ConfigManager_1.ConfigManager.PhantomArenaConfig
                .GetSlotLongPressStartTime(this.ActivityId),
            SlotLongPressEndTime: ConfigManager_1.ConfigManager.PhantomArenaConfig.GetSlotLongPressEndTime(
                this.ActivityId),
            OnCoreSlotItemSortClick: this.ibu,
            OnCoreSlotItemLongPress: this.Vzm,
            CanCoreSlotItemToggleChange: this.KTu,
            OnNormalSlotItemSortClick: this.t61,
            OnNormalSlotItemLongPress: this.Vzm,
            CanNormalSlotItemToggleChange: this.i61,
            CanFieldSlotItemToggleChange: this.gYm,
            OnSlotItemLongPressEnd: this.Hzm,
            OnSlotCardPointEnterCallback: this.qgf,
            OnSlotCardPointExitCallback: this.Ogf,
            SortContext: {
                SortType: this.CurSlotSortType,
                IsAscending: this.IsAscending
            },
            ShowLocked: !1,
            ShowOutlook: !0,
            IsNeedFieldCard: !1,
            IsNeedRequestCheckCardSkillUnlock: t
        };
        this.DeckSlotsPanel?.RefreshByData(t)
    }
    RefreshElementTab() {
        var t = this.DeckInfo.GetElementList();
        for (const i of this.TabDataList)
            if (0 === i.TabType) i.IsArrivedMax = this.DeckInfo.IsDeckFull();
            else {
                const s = PhantomArenaDefine_1.cardTabTypeToElementConfigId[i.TabType];
                var e = this.DeckInfo.CheckCanAddElement(s);
                i.IsDisable = !e, i.ShowRedDot = -1 !== t.findIndex(t => t === s)
            } this.NV1?.RefreshAllGridProxies()
    }
    RefreshFullTip() {
        var t = this.TabDataList[this.CurSelectedElementTabIndex].TabType,
            t = PhantomArenaDefine_1.cardTabTypeToElementConfigId[t],
            e = this.DeckInfo.IsDeckFull(),
            t = void 0 !== t && !this.DeckInfo.CheckCanAddElement(t),
            e = (this.GetItem(16)
                .SetUIActive(e || t), t ? "PrefabTextItem_3954833905_Text" : "PrefabTextItem_3799404500_Text");
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(15), e)
    }
    RemoveCardSlotByElements(t) {
        this.DeckInfo && (this.DeckInfo.RemoveCardByElements(t) ? (this.p61(), this.Fau(), this.DeckSlotsPanel
            .RefreshCardSlot(), this.DeckSlotsPanel.RefreshCardSlotElements(), this.RefreshElementTab(),
            this.RefreshFullTip()) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 43,
            "移除卡牌异常"))
    }
    RemoveAllCardSlot() {
        this.DeckInfo && (this.DeckInfo.RemoveAllCard() ? (this.p61(), this.Fau(), this.DeckSlotsPanel
            .RefreshCardSlot(), this.DeckSlotsPanel.RefreshCardSlotElements(), this.RefreshElementTab(),
            this.RefreshFullTip()) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 43,
            "移除卡牌异常"))
    }
    KV1(t) {
        this.CurSelectedElementTabIndex = t, this.NV1?.SelectGridProxy(t)
    }
    T7i() {
        var t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventDataPosition(0),
            t = Vector2D_1.Vector2D.Create(t.X, t.Y),
            e = (t.FromUeVector2D(UiLayer_1.UiLayer.UiRootItem.GetCanvasScaler()
                    .ConvertPositionFromViewportToLGUICanvas(t.ToUeVector2D(!0))), ConfigManager_1.ConfigManager
                .PhantomArenaConfig.GetCardSlotItemLongPressOffsetX()),
            i = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetCardSlotItemLongPressOffsetY(),
            e = t.X + e,
            t = t.Y + i;
        this.GetItem(17)
            .SetLGUISpaceAbsolutePosition(new UE.Vector(e, t, 0))
    }
    f61() {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetAllPhantomBattleCardFilter(),
            e = [];
        for (const s of t) {
            var i = {
                ConfigId: s.Id,
                Name: s.Name
            };
            e.push(i)
        }
        this.CardFilterEntrance.UpdateDataList(e);
        t = t.findIndex(t => t.Id === this.CurCostFilter);
        this.CardFilterEntrance.SelectItemByIndex(t, !1)
    }
    g61() {
        var t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetAllPhantomBattleCardSlotSort(),
            e = [];
        for (const s of t) {
            var i = {
                ConfigId: s.Id,
                Name: s.Name
            };
            e.push(i)
        }
        this.SlotSortEntrance.UpdateDataList(e);
        t = t.findIndex(t => t.Id === this.CurSlotSortType);
        this.SlotSortEntrance.SelectItemByIndex(t, !1), this.SlotSortEntrance.ChangeSortAscending(this
            .IsAscending, !0, !1)
    }
    Pj1() {
        this.ViewModel && this.ViewModel.SetOverrideCloseFunc(this.AMo)
    }
    xj1() {
        this.ViewModel && this.ViewModel.ResetOverrideCloseFunc()
    }
    tY1(t) {
        this.DeckInfo?.RemoveAllCard();
        for (const i of t.GetCardSlotList()) {
            var e;
            ModelManager_1.ModelManager.PhantomArenaModel.IsCardUnlock(i.CardId) && (e = {
                CardId: i.CardId,
                Cost: i.Cost,
                Element: i.Element,
                MaxCount: i.Count,
                AddCount: i.Count,
                CardType: i.CardType
            }, this.DeckInfo?.AddCard(e))
        }
        this.DeckInfo && PhantomArenaController_1.PhantomArenaController.RequestCheckCardSkillUnlock(this
                .DeckInfo, this.EYm), this.p61(), this.Fau(), this.LK1(!1), this.RefreshElementTab(), this
            .RefreshFullTip()
    }
    OnBeforeDestroy() {
        this.ViewModel?.EndEditDeck()
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var e, i;
        if (t && 0 !== t.length) return "Card" === (e = t[0]) ? (i = Number(t[1]), (i = this.CardLayout
                ?.GetLayoutItemByIndex(i)
                ?.GetRootItem()) ? [i, i] : void 0) : "CardDetail" === e || "New:CardDetail" === e ? (i =
                Number(t[1]), this.CardLayout?.GetLayoutItemByIndex(i)
                ?.GetGuideUiItemAndUiItemForShowEx(t)) : "CardInGroup" === e ? this.DeckSlotsPanel
            ?.GetGuideUiItemAndUiItemForShowEx(t) : void 0
    }
}
exports.PhantomArenaDeckBuilderTabView = PhantomArenaDeckBuilderTabView;
//# sourceMappingURL=PhantomArenaDeckBuilderTabView.js.map

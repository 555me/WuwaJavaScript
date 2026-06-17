"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DeckBuilderDeckSlotsPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    CardElementItem_1 = require("../../Common/CardItem/Item/CardElementItem"),
    PhantomArenaController_1 = require("../../PhantomArenaController"),
    DeckBuilderCardSlotItem_1 = require("./DeckBuilderCardSlotItem"),
    DeckBuilderFieldCardItem_1 = require("./DeckBuilderFieldCardItem"),
    ITEM_LOCATION_TOLERANCE = .1;
class DeckBuilderDeckSlotsPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Data = void 0, this.CurCoreSlotData = void 0, this.CurFieldSlotData = void 0,
            this.CurNormalSlotDataList = [], this.WTu = void 0, this.dYm = void 0, this.NormalSlotScrollLayout =
            void 0, this.CoreElementLayout = void 0, this.NormalElementLayout = void 0, this.ZX1 = 0, this.keu =
            0, this.Oeu = new Map, this.mYm = t => {
                this.RefreshFieldCardEffectUnlock(t)
            }, this.e61 = () => {
                var t = new DeckBuilderCardSlotItem_1.DeckBuilderCardSlotItem;
                return t.LongPressStartTime = this.Data?.SlotLongPressStartTime ?? 0, t.LongPressEndTime = this
                    .Data?.SlotLongPressEndTime ?? 0, t.CanToggleChange = this.i61, t.ShortClickCallback =
                    t => {
                        this.Data?.OnNormalSlotItemSortClick?.(t)
                    }, t.LongPressCallback = (t, i) => {
                        this.Data?.OnNormalSlotItemLongPress?.(t, i)
                    }, t.LongPressEndCallback = this.Data?.OnSlotItemLongPressEnd, t.OnToggleStateChange = (t,
                        i) => {
                        this.Data?.OnNormalSlotItemToggleStateChange?.(t, i)
                    }, t.OnPointEnterCallback = t => {
                        this.Data?.OnSlotCardPointEnterCallback?.(t)
                    }, t.OnPointExitCallback = () => {
                        this.Data?.OnSlotCardPointExitCallback?.()
                    }, t
            }, this.i61 = t => this.Data.CanNormalSlotItemToggleChange(t), this.QTu = () => {
                var t = new DeckBuilderCardSlotItem_1.DeckBuilderCardSlotItem;
                return t.CanToggleChange = this.KTu, t.ShortClickCallback = t => {
                    this.Data?.OnCoreSlotItemSortClick?.(t)
                }, t.LongPressCallback = (t, i) => {
                    this.Data?.OnCoreSlotItemLongPress?.(t, i)
                }, t.LongPressEndCallback = () => {
                    this.Data?.OnSlotItemLongPressEnd?.()
                }, t.OnToggleStateChange = (t, i) => {
                    this.Data?.OnCoreSlotItemToggleStateChange?.(t, i)
                }, t.OnPointEnterCallback = t => {
                    this.Data?.OnSlotCardPointEnterCallback?.(t)
                }, t.OnPointExitCallback = () => {
                    this.Data?.OnSlotCardPointExitCallback?.()
                }, t
            }, this.KTu = t => this.Data.CanCoreSlotItemToggleChange(t), this.fYm = () => {
                var t = new DeckBuilderCardSlotItem_1.DeckBuilderCardSlotItem;
                return t.CanToggleChange = this.gYm, t.ShortClickCallback = t => {
                    this.Data?.OnCoreSlotItemSortClick?.(t)
                }, t.LongPressCallback = (t, i) => {
                    this.Data?.OnCoreSlotItemLongPress?.(t, i)
                }, t.LongPressEndCallback = () => {
                    this.Data?.OnSlotItemLongPressEnd?.()
                }, t.OnToggleStateChange = (t, i) => {
                    this.Data?.OnFieldSlotItemToggleStateChange?.(t, i)
                }, t.OnPointEnterCallback = t => {
                    this.Data?.OnSlotCardPointEnterCallback?.(t)
                }, t.OnPointExitCallback = () => {
                    this.Data?.OnSlotCardPointExitCallback?.()
                }, t
            }, this.gYm = t => this.Data.CanFieldSlotItemToggleChange(t), this.jli = () => new CardElementItem_1
            .CardElementItem, this.qeu = t => {
                1 === t && this.SwitchMaskState(2)
            }, this.XTu = t => {
                1 === t && this.SwitchMaskState(1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [2, UE.UIItem],
            [9, UE.UIItem],
            [4, UE.UILayoutBase],
            [3, UE.UIText],
            [5, UE.UIItem],
            [7, UE.UIItem],
            [11, UE.UILayoutBase],
            [10, UE.UIText],
            [12, UE.UIItem],
            [13, UE.UIScrollViewWithScrollbarComponent],
            [14, UE.UIVerticalLayout],
            [15, UE.UIItem],
            [6, UE.UIItem],
            [1, UE.UIExtendToggle],
            [8, UE.UIExtendToggle],
            [16, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.WTu = this.QTu(), this.NormalSlotScrollLayout = new GenericScrollViewNew_1.GenericScrollViewNew(
                this.GetScrollViewWithScrollbar(13), this.e61, void 0, !1, this.GetVerticalLayout(14)), this
            .CoreElementLayout = new GenericLayout_1.GenericLayout(this.GetLayoutBase(4), this.jli), this
            .NormalElementLayout = new GenericLayout_1.GenericLayout(this.GetLayoutBase(11), this.jli);
        var t = [],
            t = (this.GetItem(16) && (this.dYm = new DeckBuilderFieldCardItem_1.DeckBuilderFieldCardItem, this
                .dYm.FieldSlotItem = this.fYm(), t.push(this.dYm.CreateThenShowByActorAsync(this.GetItem(16)
                    .GetOwner()))), t.push(this.WTu.CreateThenShowByActorAsync(this.GetItem(7)
                .GetOwner())), await Promise.all(t), this.GetExtendToggle(1)),
            i = this.GetExtendToggle(8);
        t.SetToggleState(2), this.Oeu.set(1, {
            SlotType: 1,
            Toggle: t,
            MaskItem: this.GetItem(2),
            Enabled: !1
        }), i.SetToggleState(2), this.Oeu.set(2, {
            SlotType: 2,
            Toggle: i,
            MaskItem: this.GetItem(9),
            Enabled: !1
        }), t.OnStateChange.Add(this.XTu), i.OnStateChange.Add(this.qeu)
    }
    RefreshByData(t) {
        this.Data = t, this.dYm && (this.dYm.OnEffectBtnClickCallback = this.Data.OnFieldCardItemEffectBtnClick,
                this.dYm.FieldSlotItem.LongPressStartTime = this.Data?.SlotLongPressStartTime ?? 0, this.dYm
                .FieldSlotItem.LongPressEndTime = this.Data?.SlotLongPressEndTime ?? 0), this.WTu && (this.WTu
                .LongPressStartTime = this.Data?.SlotLongPressStartTime ?? 0, this.WTu.LongPressEndTime = this
                .Data?.SlotLongPressEndTime ?? 0), t.IsNeedRequestCheckCardSkillUnlock &&
            PhantomArenaController_1.PhantomArenaController.RequestCheckCardSkillUnlock(t.DeckInfo, this.mYm),
            this.RefreshCardSlot(), this.RefreshCardSlotElements(), this.RefreshNameText()
    }
    RefreshCardSlot(t, i = !1) {
        this.RefreshCoreCardSlot(t), this.RefreshFieldCardSlot(t), this.RefreshNormalCardSlot(t, i)
    }
    Diu(t) {
        var i = t.CardId,
            e = this.Data.ShowLocked && !ModelManager_1.ModelManager.PhantomArenaModel.IsCardUnlock(i);
        return {
            SlotInfo: t,
            Locked: e,
            RedDotState: e && ModelManager_1.ModelManager.PhantomArenaModel.CanCardUnlock(i),
            OutlookUnlocked: this.Data.ShowOutlook && ModelManager_1.ModelManager.PhantomArenaModel
                .IsCardOutlookUnlock(i),
            NeedPlayAddAnim: !1
        }
    }
    RefreshCoreCardSlot(t) {
        var i = this.Data.DeckInfo,
            e = i.GetCoreCardSlot(),
            s = i.IsCoreCardSlotLocked(),
            h = void 0 !== e,
            h = (this.WTu.SetActive(!s && h), this.GetItem(5)
                .SetUIActive(!s && !h), this.GetItem(6)
                .SetUIActive(s), e?.Count ?? 0),
            s = i.GetCoreCardCountLimit();
        this.GetText(3)
            .SetText(h + "/" + s), e && (this.CurCoreSlotData = this.Diu(e), t && t === this.CurCoreSlotData
                .SlotInfo.CardId && (this.CurCoreSlotData.NeedPlayAddAnim = !0), this.WTu.Refresh(this
                    .CurCoreSlotData, !1, 0))
    }
    RefreshFieldCardSlot(t) {
        var i;
        this.Data.IsNeedFieldCard ? (this.dYm?.SetUiActive(!0), i = this.Data.DeckInfo, this.dYm?.RefreshItem(i,
            t), (i = i.GetFieldCardSlot()) && (i = this.Diu(i), t && t === i.SlotInfo.CardId && (i
            .NeedPlayAddAnim = !0), this.dYm?.RefreshSlotItem(i))) : this.dYm?.SetUiActive(!1)
    }
    RefreshNormalCardSlot(t, i = 0, e = 0) {
        var s = this.Data.DeckInfo,
            h = Array.from(s.GetNormalCardSlotList());
        ModelManager_1.ModelManager.PhantomArenaModel.SortCardSlotList(h, this.Data.SortContext), this
            .CurNormalSlotDataList = [];
        for (const a of h) {
            var r = this.Diu(a);
            r.NeedPlayAddAnim = void 0 !== t && t === r.SlotInfo.CardId, this.CurNormalSlotDataList.push(r)
        }
        this.NormalSlotScrollLayout?.RefreshByData(this.CurNormalSlotDataList, () => {
            var t;
            0 === e || (t = this.CurNormalSlotDataList.findIndex(t => t.SlotInfo.CardId === e)) < 0 || (
                    t = this.NormalSlotScrollLayout.GetItemByIndex(t)) && 0 !== this
                .NormalSlotScrollLayout.IsItemInViewport(t, ITEM_LOCATION_TOLERANCE) && this
                .NormalSlotScrollLayout.ScrollTo(t)
        });
        h = 0 < this.CurNormalSlotDataList.length, this.GetVerticalLayout(14)
            .RootUIComp.SetUIActive(h), this.GetItem(12)
            .SetUIActive(!h), h = s.GetNormalCardCount(), s = s.GetNormalCardCountLimit();
        this.GetText(10)
            .SetText(h + "/" + s)
    }
    RefreshFieldCardEffectUnlock(t) {
        var i, e = this.Data.DeckInfo.GetFieldCardSlot();
        e && this.dYm && (e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(e
            .CardId), i = t.cGm >= t.uGm ? e.FieldConditionDesc : e.FieldUnlockConditionDesc, t = {
            CurrentProgress: t.cGm,
            MaxProgress: t.uGm,
            Icon: e.FieldConditionIcon,
            ConditionDesc: i
        }, this.dYm?.RefreshEffectUnlock(t))
    }
    RefreshCardSlotElements() {
        this.YTu(), this.y61()
    }
    YTu() {
        var t = this.Data.DeckInfo.GetCoreCardSlot(),
            i = [];
        t && i.push(t.Element), this.CoreElementLayout?.RefreshByData(i)
    }
    y61() {
        this.NormalElementLayout?.RefreshByData(this.Data.DeckInfo.GetElementList())
    }
    RefreshNameText() {
        this.GetText(0)
            .SetText(this.Data.DeckInfo.GetDeckName())
    }
    RefreshBySortContext(t) {
        this.Data.SortContext = t, this.RefreshNormalCardSlot()
    }
    SelectFieldCardSlot() {
        var t = this.Data.DeckInfo.GetFieldCardSlot();
        return void 0 !== t && (this.NormalSlotScrollLayout?.SelectGridProxy(), this.WTu.OnDeselected(!1), this
            .ZX1 = t.CardId, !0)
    }
    SelectCoreCardSlot() {
        var t = this.Data.DeckInfo.GetCoreCardSlot();
        return void 0 !== t && (this.NormalSlotScrollLayout?.SelectGridProxy(), this.dYm?.FieldSlotItem
            ?.OnDeselected(!1), this.WTu.OnSelected(!1), this.ZX1 = t.CardId, !0)
    }
    SelectNormalCardSlotByIndex(t) {
        return this.WTu.OnDeselected(!1), this.dYm?.FieldSlotItem?.OnDeselected(!1), this.NormalSlotScrollLayout
            .SelectGridProxy(t), t < 0 || t >= this.CurNormalSlotDataList.length ? (Log_1.Log.CheckError() &&
                Log_1.Log.Error("PhantomArena", 43, "SelectNormalCardSlotByIndex Error, index out of range"), !1
                ) : (this.ZX1 = this.CurNormalSlotDataList[t].SlotInfo.CardId, !0)
    }
    RefreshOutlookByCardId(i) {
        var t = this.Data.ShowOutlook && ModelManager_1.ModelManager.PhantomArenaModel.IsCardOutlookUnlock(i),
            e = this.CurCoreSlotData;
        e && i === e.SlotInfo.CardId ? (e.OutlookUnlocked = t, this.WTu.RefreshOutlookState()) : (e = this
            .CurNormalSlotDataList.findIndex(t => t.SlotInfo.CardId === i)) < 0 || (this
            .CurNormalSlotDataList[e].OutlookUnlocked = t, this.NormalSlotScrollLayout.GetScrollItemByIndex(
                e)
            ?.RefreshOutlookState())
    }
    GetSelectedCardId() {
        return this.ZX1
    }
    SetMaskAreaEnabled(t, i) {
        var e, s = this.Oeu.get(t);
        s && s.Enabled !== i && (s.Enabled = i, e = s.Toggle, i ? this.keu === t ? (s.MaskItem.SetUIActive(!1),
            e.SetToggleState(1, !1)) : (s.MaskItem.SetUIActive(!0), e.SetToggleState(0, !1)) : (e
            .SetToggleState(2, !1), this.keu === t && (this.keu = 0)))
    }
    SwitchMaskState(t) {
        var i, e;
        this.keu !== t && (i = this.Oeu.get(t)) && i.Enabled && (i = this.Oeu.get(this.keu), e = this.Oeu.get(
            t), this.keu = t, i && i.Enabled && (i.MaskItem.SetUIActive(!0), i.Toggle.SetToggleState(0, !
            1)), e) && e.Enabled && (e.MaskItem.SetUIActive(!1), e.Toggle.SetToggleState(1, !1))
    }
    GamepadTriggerDeckBuilderCardInfoView(i) {
        if (i === this.WTu.GetRootItem()) this.WTu.TriggerLongPress();
        else
            for (let t = 0; t < this.CurNormalSlotDataList.length; t++) {
                var e = this.NormalSlotScrollLayout.GetScrollItemByIndex(t);
                if (e?.GetRootItem() === i) return void e.TriggerLongPress()
            }
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        return t && !(t.length <= 0) && "CardInGroup" === t[0] && (t = Number(t[1]), t = this
            .NormalSlotScrollLayout?.GetItemByIndex(t)) ? [t, t] : void 0
    }
}
exports.DeckBuilderDeckSlotsPanel = DeckBuilderDeckSlotsPanel;
//# sourceMappingURL=DeckBuilderDeckSlotsPanel.js.map

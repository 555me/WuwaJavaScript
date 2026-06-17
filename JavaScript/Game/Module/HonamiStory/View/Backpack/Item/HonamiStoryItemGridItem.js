"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryItemGridItem = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    HonamiStoryDefine_1 = require("../../../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../../../HonamiStoryUtil"),
    HonamiStoryGridDynamic_1 = require("./HonamiStoryGridDynamic");
class HonamiStoryItemGridItem extends UiPanelBase_1.UiPanelBase {
    constructor(i) {
        super(), this.ItemData = i, this.SPe = void 0, this.OnClickedGridTipsCb = void 0, this
            .DraggableComponent = void 0, this.BackpackType = 1, this.LockItem = void 0, this.SellItem = void 0,
            this.SellValueItem = void 0, this.OverflowItem = void 0, this.DragGridFrame = void 0, this.Lnm = !1,
            this.Oqm = !0, this.OnTipsCallback = () => {
                this.OnClickedGridTipsCb && this.OnClickedGridTipsCb()
            }, this.OnClickedToggle = () => {
                var i, t;
                this.Oqm ? 0 === (t = (i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic())
                        .GetLogicState()) ? i.OnClickGrid(this.ItemData, this.OnTipsCallback, this) && (i
                        .TipsItem.SetItemDataOut(void 0), this.ExecuteDoubleClickLogic()) : this
                    .DoLogicStateFunc(t) : this.CancelToggleSelect()
            }, this.OnHideCallback = () => {
                this.CancelToggleSelect()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.OnClickedToggle]
        ]
    }
    OnStart() {
        this.Lnm ? this.GetExtendToggle(0)
            ?.SetEnable(!1) : this.DraggableComponent = this.GetExtendToggle(0)
    }
    OnBeforeDestroy() {
        this.LockItem = void 0
    }
    Refresh(e, i) {
        this.ItemData = e;
        var s = ModelManager_1.ModelManager.HonamiStoryModel,
            h = this.GetTexture(1);
        if (h) {
            var r, o = this.Lnm ? e.GetIsDragCross() : e.GetIsCross(),
                a = e.GetBaseGridWidth(o),
                n = e.GetBaseGridHeight(o);
            let i = 0,
                t = 0;
            t = 3 !== this.BackpackType ? (r = HonamiStoryDefine_1.HonamiBackpackTypeMap.get(this.BackpackType),
                    r = s.GetBackPackData(r), i = r.GetCellWidth() * a + (a - 1) * r
                .GetCellHorizontalInterval(), r.GetCellHeight() * n + (n - 1) * r.GetCellVerticalInterval()) : (
                    r = s.GetPlayerBackpackData(), i = r.GetCellWidth() * a + (a - 1) * r
                    .GetCellHorizontalInterval(), r.GetCellHeight() * n + (n - 1) * r.GetCellVerticalInterval()
                    ), this.RootItem.SetWidth(i), this.RootItem.SetHeight(t), h.SetWidth(o ? t : i), h
                .SetHeight(o ? i : t), this.SetTextureShowUntilLoaded(e.GetIconBackpack(), h), h.SetUIActive(!
                0);
            a = o ? s.TransRotation : s.NormalRotation;
            h.SetUIRelativeRotation(a), this.RefreshLogicData()
        }
    }
    GetPanelForHover() {
        return this.GetItem(5)
    }
    SetLockItemEnable(i, t) {
        this.Lnm || (this.LockItem?.SetUiActive(i), this.LockItem?.RefreshMask(t, this.ItemData, this
            .BackpackType), i && !this.LockItem && (this.LockItem = new HonamiStoryGridDynamic_1
            .HonamiStoryItemLockStateItem, this.LockItem.CreateThenShowByResourceIdAsync(
                "UiItem_HonamiStoryItemTagLock", this.RootItem)
            .then(() => {
                this.LockItem?.SetUiActive(i), this.LockItem?.RefreshMask(t, this.ItemData, this
                    .BackpackType)
            })))
    }
    SetSellItemEnable(i) {
        this.SellItem?.SetUiActive(i), this.SellItem?.SetSelected(this.ItemData.GetIsSelected()), this
            .SetSellItemValueEnable(i), i && !this.SellItem && (this.SellItem = new HonamiStoryGridDynamic_1
                .HonamiStoryItemSellAllItem, this.SellItem.CreateThenShowByResourceIdAsync(
                    "UiItem_HonamiStoryItemTagSell", this.GetItem(2))
                .then(() => {
                    var i = 4 === ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState() && !
                        this.ItemData.IsLock();
                    this.SellItem?.SetUiActive(i), this.SellItem?.SetSelected(i && this.ItemData
                        .GetIsSelected())
                }))
    }
    SetSellItemValueEnable(i) {
        this.SellValueItem?.SetUiActive(i), i && this.SellValueItem?.Refresh(this.ItemData), i && !this
            .SellItem && (this.SellValueItem = new HonamiStoryGridDynamic_1.HonamiStoryItemSellValueItem, this
                .SellValueItem.CreateThenShowByResourceIdAsync("PnlItemCost", this.GetItem(2))
                .then(() => {
                    var i = 4 === ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState() && !
                        this.ItemData.IsLock();
                    this.SellValueItem?.SetUiActive(i), i && void 0 !== this.ItemData && this.SellValueItem
                        ?.Refresh(this.ItemData)
                }))
    }
    GetTipsRoot() {
        return this.GetItem(4)
    }
    GetData() {
        return this.ItemData
    }
    GetIncId() {
        return this.ItemData?.GetIncId() ?? -1
    }
    SetBackpackType(i) {
        this.BackpackType = i
    }
    GetBackpackType() {
        return this.BackpackType
    }
    SetIsForDrag(i) {
        (this.Lnm = i) && (this.GetItem(3)
            ?.SetUIActive(!1), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), i =
            HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon(), this.BackpackType = i ? 1 : 0, this
            .GetExtendToggle(0)
            ?.SetSelfInteractive(!1), this.DragGridFrame = new HonamiStoryGridDynamic_1
            .HonamiStoryDragItemFrameItem, this.DragGridFrame.CreateThenShowByResourceIdAsync(
                "UiItem_HonamiStoryItemDrag", this.GetItem(2)))
    }
    SetCanOpenTips(i) {
        this.Oqm = i
    }
    SetOverFlowEnable(i) {
        i ? this.OverflowItem ? this.OverflowItem.InAsyncLoading() || this.OverflowItem?.SetUiActive(!0) : (this
            .OverflowItem = new UiPanelBase_1.UiPanelBase, this.OverflowItem
            .CreateThenShowByResourceIdAsync("UiItem_HonamiStoryItemTagOverflow", this.GetItem(2))
            .then(() => {
                var i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(1),
                    t = this.ItemData.GetRow(),
                    i = i.GetHeightCount(!1),
                    t = t + this.ItemData.GetGridHeight() > i;
                this.OverflowItem?.SetUiActive(t)
            })) : this.OverflowItem?.SetUiActive(!1)
    }
    RefreshLogicData() {
        var i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
        this.SetLockItemEnable(this.ItemData.IsLock(), 4 === i), 0 === i ? (this.SetSellItemEnable(!1), this
            .SellItem?.SetUiActive(!1)) : 4 === i && (this.ItemData.IsLock() ? this.SetSellItemEnable(!1) :
            this.SetSellItemEnable(!0))
    }
    ExecuteDoubleClickLogic() {
        var i;
        0 === this.BackpackType ? this.NormalBagDoubleClick() : 1 === this.BackpackType ? void 0 === UiManager_1
            .UiManager.GetViewByName("HonamiStoryBackpackView") ? this.ItemData.IsLock() ? ControllerHolder_1
            .ControllerHolder.ScrollingTipsController.ShowTipsByTextId("HonamiStory_TryDiscardLockItem") :
            ModelManager_1.ModelManager.HonamiStoryModel.SetItemIntoBag(this.ItemData, 2, 3) : this
            .NormalBagDoubleClick() : 2 === this.BackpackType && (i = this.ItemData.GetPosition(),
                ModelManager_1.ModelManager.HonamiStoryModel.QuickPickUpFromPickUpBox(this.ItemData, i))
    }
    NormalBagDoubleClick() {
        var i;
        1 === this.ItemData.GetItemType() ? (i = this.ItemData.GetPosition(), ModelManager_1.ModelManager
                .HonamiStoryModel.QuickEquipFromBackpack(this.ItemData, i) || ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId("HonamiStory_ShowTips_CantQuickEquip")) :
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "HonamiStory_CantEquipNormalItem")
    }
    DoLogicStateFunc(i) {
        var t, e, s;
        4 === i ? this.DoSellLogic() : 1 === i || 2 === i ? (s = (e = (t = ModelManager_1.ModelManager
                    .HonamiStoryModel.GetBackpackLogic())
                .TipsItem)
            .GetItemDataOut(), t?.CloseTips(), this.ItemData === s && e.SetItemDataOut(s), this
            .OnClickedToggle()) : 3 === i && (this.DraggableComponent?.SetToggleState(0), ModelManager_1
            .ModelManager.HonamiStoryModel.SetBackpackLogicState(0), ModelManager_1.ModelManager
            .HonamiStoryModel.GetBackpackLogic()
            .OnClickGrid(this.ItemData, this.OnTipsCallback, this)) && this.ExecuteDoubleClickLogic()
    }
    DoSellLogic() {
        this.ItemData.IsLock() ? this.DraggableComponent.SetToggleState(0) : (ModelManager_1.ModelManager
            .HonamiStoryModel.GetBackpackLogic()
            .RegisterSingleSellItem(this.ItemData), this.RefreshLogicData(), this.DraggableComponent
            ?.SetToggleState(0))
    }
    CancelToggleSelect() {
        this.DraggableComponent.SetToggleState(0)
    }
    PlayMoveItemSeq() {
        this.Lnm && HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView() && this.SPe?.PlayOrReplaySequenceByName(
            "MoveUp")
    }
    SetIsEnable(i) {
        this.DraggableComponent?.SetSelfInteractive(i)
    }
}
exports.HonamiStoryItemGridItem = HonamiStoryItemGridItem;
//# sourceMappingURL=HonamiStoryItemGridItem.js.map

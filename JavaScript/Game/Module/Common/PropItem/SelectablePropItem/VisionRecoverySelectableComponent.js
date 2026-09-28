"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionRecoverySelectableComponent = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
CalabashDefine_1 = require("../../../Calabash/CalabashDefine");
PhantomStackUtil_1 = require("../../../Inventory/PhantomStackUtil");
PhantomStackCountPopupView_1 = require("../../../Inventory/Views/PhantomStackCountPopupView");
ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController");
SelectableComponent_1 = require("./SelectableComponent");
SelectablePropVisionRecoveryItemGrid_1 = require("./SelectablePropVisionRecoveryItemGrid");
class VisionRecoverySelectableComponent extends SelectableComponent_1.SelectableComponent
{
    constructor()
    {
        super(...arguments);
        this.InitItem = () =>
        {
            var e = new SelectablePropVisionRecoveryItemGrid_1.SelectablePropVisionRecoveryItemGrid;
            return e.BindLongPress(1, (e, t, i) =>
            {
                this.MXS(e, t, i) || this.AddFunction(e, t, i)
            }; this.CanItemLongPress), e.BindReduceLongPress((e, t, i) =>
            {
                this.xXS(e, t, i) || this.ReduceFunction(e, t, i)
            }), e.BindAfterApply(this.OnAfterApplyMediumItemGrid), e.BindOnCanExecuteChange(this.kXS), e
        };
        this.kXS = (e, t, i) =>
        {
            return (!e || !this.GXS(e.IncId)) && this.OnCanExecuteChange(e, t, i)
        }
    }
    CanAddMaterial(e; t = !1)
    {
        var i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(e.IncId);
        return 0 < i.GetPhantomLevel() || 0 < i.GetExp() ? (t && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Text_EchoFull_Text"), !1) : e.GetIsLock() ? (t && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("WeaponLockTipsText"), !1) : e.OnlyGold && i.GetQuality() < CalabashDefine_1.VISION_GOLD_QUALITY ? (t && ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("DirectionalFusion_OnlyGold"), !1) : (i = this.GetSelectedData(e); this.GXS(e.IncId) ? 0 < (i?.SelectedCount ?? 0) || !(PhantomStackUtil_1.PhantomStackUtil.GetSelectedUnitCount(this.SelectedDataList) >= this.MaxSize && (t && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Text_EchoLimit_Text"), 1)) : !(i?.SelectedCount && i.SelectedCount === e.Count || (!i && PhantomStackUtil_1.PhantomStackUtil.GetSelectedUnitCount(this.SelectedDataList) >= this.MaxSize ? (t && ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("Text_EchoLimit_Text"), 1) : this.Data.CheckIfCanAddFunction && !this.Data.CheckIfCanAddFunction(this.SelectedDataList, e.IncId, e.ItemId, 1))))
    }
    xXS(e, t, i)
    {
        return !(!i || !this.GXS(i.IncId) || (e && (this.MoveSelectFrameTo(i); this.EXS(i, t, 0)), 0))
    }
    MXS(e, t, i)
    {
        const n = i;
        var o;
        return !!n && !!(i = this.GXS(n.IncId)) && (e && !UiManager_1.UiManager.IsViewOpen("PhantomStackCountPopupView") && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSelectItemAdd, n.ItemId, n.IncId); this.CanAddMaterial(n, !0)) && (this.MoveSelectFrameTo(n); e = this.GetSelectedData(n)?.SelectedCount ?? 0; o = this.MaxSize - (PhantomStackUtil_1.PhantomStackUtil.GetSelectedUnitCount(this.SelectedDataList) - e), (i = Math.min(i.GetStackCount(), o)) <= 0 || ((o = new PhantomStackCountPopupView_1.PhantomStackCountPopupData).IncId = n.IncId; o.MaxCount = i; o.MinCount = 0; o.InitCount = 0 < e ? e : 1; o.OnConfirm = e =>
        {
            this.EXS(n, t, e)
        }, UiManager_1.UiManager.OpenView("PhantomStackCountPopupView", o))), !0)
    }
    EXS(e, t, i)
    {
        var n = this.GetSelectedData(e);
        n = (i <= 0 ? (n && this.RemoveSelectedDataByIncId(e.IncId); e.SelectedCount = 0) : n ? (n.SelectedCount = i; e.SelectedCount = i) : (e.SelectedCount = i; this.SelectedDataList.push(e)); this.UpdateChangeItemSelectList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSelectItemAdd, e.ItemId, e.IncId), t);
        n.RefreshUi(e);
        this.RefreshSelectFrame(n, 0 < i)
    }
    GXS(e)
    {
        e = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(e);
        return e?.IsStack() ? e : void 0
    }
}
exports.VisionRecoverySelectableComponent = VisionRecoverySelectableComponent;
//# sourceMappingURL=VisionRecoverySelectableComponent.js.map

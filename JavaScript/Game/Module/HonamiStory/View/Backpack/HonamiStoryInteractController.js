"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryInteractController = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    HonamiStoryController_1 = require("../../HonamiStoryController"),
    HonamiStoryDefine_1 = require("../../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../../HonamiStoryUtil"),
    HonamiStoryInteractOperateAgent_1 = require("./HonamiStoryInteractOperateAgent"),
    HonamiStoryGridItemBase_1 = require("./Item/HonamiStoryGridItemBase");
class HonamiStoryInteractController {
    constructor() {
        this.dCd = void 0, this.Ugo = void 0, this.ASf = void 0, this.DSf = void 0, this.USf = void 0, this.xSf = -
            1, this.Xpt = void 0, this.PanelBaseList = [], this.BackpackView = void 0, this.PickUpBackpackView =
            void 0, this.IsSellDragging = !1, this.Tgd = new HonamiStoryInteractOperateAgent_1
            .HonamiStoryInteractOperateAgent
    }
    async Init(t) {
        var i = [];
        this.dCd = t, this.Ugo = new HonamiStoryGridItemBase_1.HonamiStoryGridItemBase(!1), this.Ugo.SetIsForDrag(!
                0), i.push(this.Ugo.CreateByResourceIdAsync("UiItem_HonamiStoryGrid", this.dCd)), this.ASf =
            new UiPanelBase_1.UiPanelBase, this.DSf = new UiPanelBase_1.UiPanelBase, this.USf = new UiPanelBase_1
            .UiPanelBase, i.push(this.ASf.CreateByResourceIdAsync("UiItem_HonamiStoryGridState", this.dCd)), i.push(
                this.DSf.CreateByResourceIdAsync("UiItem_HonamiStoryItemState", this.dCd)), i.push(this.USf
                .CreateByResourceIdAsync("UiItem_HonamiStoryItemState", this.dCd)), await Promise.all(i), this.Ugo
            .SetUiActive(!1), this.ASf.SetUiActive(!1), this.DSf.SetUiActive(!1), this.USf.SetUiActive(!1)
    }
    OnBeforeShow() {
        this.Ugo.GetRootItem()
            .SetPivot(new UE.Vector2D(.5, .5)), this.Ugo.GetOriginalItem()
            .SetUIParent(this.dCd)
    }
    RegisterPanel(t) {
        this.PanelBaseList.push(t)
    }
    RegisterBackpackView(t) {
        this.BackpackView = t
    }
    RegisterPickUpView(t) {
        this.PickUpBackpackView = t
    }
    ClearPanel() {
        this.PanelBaseList = []
    }
    RefreshDragItem(t, i) {
        var e = t.OperateData,
            r = this.Ugo.GetData(),
            s = r?.GetIsDragCross();
        e === r && i === s || (e.SetIsDragCross(i), this.Ugo.Refresh(e, -1), r = i ? t.BaseHeight : t.BaseWidth, s =
            i ? t.BaseWidth : t.BaseHeight, (e = this.Ugo.GetRootItem())
            .SetWidth(r), e.SetHeight(s))
    }
    SetDragItemPositionByItem(t) {
        t = t.GetRootItem()
            .K2_GetComponentLocation();
        this.SetDragItemLocation(t)
    }
    SetDragItemLocation(t) {
        var i = this.Ugo.GetData(),
            e = i.GetIsDragCross(),
            r = HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView(),
            s = r ? HonamiStoryDefine_1.HONAMI_GRID_ITEM_WIDTH_MOBILE : HonamiStoryDefine_1.HONAMI_GRID_ITEM_WIDTH,
            r = r ? HonamiStoryDefine_1.HONAMI_GRID_ITEM_HEIGHT_MOBILE : HonamiStoryDefine_1
            .HONAMI_GRID_ITEM_HEIGHT,
            s = i.GetBaseGridWidth(e) * s,
            i = i.GetBaseGridHeight(e) * r;
        t.X = t.X - s / 2, t.Z = t.Z + i / 2, this.Ugo.GetRootItem()
            .K2_SetWorldLocation(t, !1, void 0, !1)
    }
    GetDragTipsRoot() {
        return this.Ugo.GetItemGridItem()
            .GetTipsRoot()
    }
    GetDragItemLocation() {
        return this.Ugo.GetRootItem()
            .K2_GetComponentToWorld()
            .GetLocation()
    }
    GetDragItemIncId() {
        return this.Ugo.GetIncId()
    }
    DragBegin(t, i) {
        this.Tgd.Clear(), this.Tgd.BaseWidth = 0, this.Tgd.BaseHeight = 0, this.Tgd.StartOperateBackpack = t, this
            .Tgd.OperateData = i.GetData(), this.RefreshDragItem(this.Tgd, !1);
        for (const e of this.PanelBaseList)
            if (4 === e.GetBackpackType()) {
                e.OnDragBegin(void 0, i);
                break
            } return this.BackpackView && this.BackpackView.OnDragBegin(), this.PickUpBackpackView && this
            .PickUpBackpackView.OnDragBegin(), !0
    }
    OnDrag(i) {
        if (i) {
            var e = this.Ugo.IsUiActiveInHierarchy();
            this.Ugo.SetUiActive(!0), !e && HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView() && this.Ugo
                .PlayMoveItemSeq(), this.SetDragItemLocation(i.GetWorldPointInPlane());
            let t = void 0;
            for (const r of this.PanelBaseList)
                if (r.CheckDragItemInViewport(i)) {
                    if (!HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView()) {
                        t = r;
                        break
                    }
                    if (3 !== r.GetBackpackType()) {
                        t = r;
                        break
                    }
                    t = r
                } t ? this.Tgd.TargetOperateBackpack !== t ? (this.Tgd.TargetOperateBackpack?.OnHoverEnd(), this.Tgd
                    .TargetOperateBackpack = t, this.Tgd.TargetOperateBackpack?.OnHover(i, this.Tgd)) : this.Tgd
                .TargetOperateBackpack.OnHover(i, this.Tgd) : (this.Tgd.TargetOperateBackpack?.OnHoverEnd(), this
                    .Tgd.TargetOperateBackpack = void 0, this.Tgd.TargetPosition = -1)
        }
    }
    DragEnd(t, i) {
        this.Ugo.SetUiActive(!1), this.bgd(t, i), this.Tgd.TargetOperateBackpack && this.Tgd.TargetOperateBackpack
            .OnHoverEnd();
        for (const e of this.PanelBaseList)
            if (4 === e.GetBackpackType()) {
                e.OnDragEnd(void 0, i);
                break
            } this.BackpackView && this.BackpackView.OnDragEnd(), this.PickUpBackpackView && this.PickUpBackpackView
            .OnDragEnd()
    }
    bgd(t, i) {
        if (t)
            if (this.Tgd.TargetOperateBackpack && this.Tgd.StartOperateBackpack) {
                if (!i.GetIsUseCancel()) {
                    i = [];
                    if (4 === this.Tgd.TargetOperateBackpack.GetBackpackType())
                        if (this.Tgd.OperateData.IsLock()) ControllerHolder_1.ControllerHolder
                            .ScrollingTipsController.ShowTipsByTextId("HonamiStory_TryDiscardLockItem");
                        else {
                            if (!ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
                                .IsBackpackView()) {
                                var e = this.Tgd.StartOperateBackpack.GetBackpackType();
                                if (2 === e) return;
                                e = 3 === e ? 4 : 2;
                                ModelManager_1.ModelManager.HonamiStoryModel.SetItemIntoBag(this.Tgd.OperateData, e,
                                    3)
                            } else {
                                e = this.Tgd.TargetOperateBackpack.GetExchangeItemSet(t, this.Tgd.OperateData);
                                if (!e) return;
                                e = this.Tgd.StartOperateBackpack.GetUpdateInfoInSendBackpack(t, this.Tgd
                                    .OperateData, e);
                                if (!e) return;
                                HonamiStoryController_1.HonamiStoryController.SendHonamiStoryDiscardItemRequest(e)
                            }
                            AudioSystem_1.AudioSystem.PostEvent("play_ui_honamistory_backpack_discard")
                        }
                    else {
                        if (this.Tgd.TargetOperateBackpack === this.Tgd.StartOperateBackpack) {
                            e = this.Tgd.TargetOperateBackpack.GetUpdateInfoInSameBackpack(t, this.Tgd.OperateData);
                            if (!e) return;
                            i.push(e)
                        } else {
                            e = this.Tgd.TargetOperateBackpack.GetExchangeItemSet(t, this.Tgd.OperateData);
                            if (!e) return;
                            if (0 === this.Tgd.StartOperateBackpack.GetBackpackType() && 0 < e.size) {
                                var r = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(1)
                                    .GetCapacity();
                                if (this.Tgd.OperateData.GetPosition() >= r) return void ControllerHolder_1
                                    .ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                                        "HonamiStory_NoSpaceForQuickAll")
                            }
                            if (!this.kff(e)) return void ControllerHolder_1.ControllerHolder
                                .ScrollingTipsController.ShowTipsByTextId("HonamiStory_TryDiscardLockItem");
                            r = this.Tgd.TargetOperateBackpack.GetUpdateInfoInReceiveBackpack(t, this.Tgd
                                .OperateData, e);
                            if (!r) return;
                            i.push(r);
                            r = this.Tgd.StartOperateBackpack.GetUpdateInfoInSendBackpack(t, this.Tgd.OperateData,
                                e);
                            if (!r) return;
                            i.push(r)
                        }
                        HonamiStoryController_1.HonamiStoryController.SendHonamiStoryBagOperateRequest(i)
                    }
                }
            } else(t = this.Tgd.OperateData) && t.SetIsDragCross(t.GetIsCross())
    }
    kff(t) {
        var i = 2 === this.Tgd.StartOperateBackpack.GetBackpackType(),
            e = 2 === this.Tgd.TargetOperateBackpack.GetBackpackType();
        if (i || e)
            if (e) {
                if (this.Tgd.OperateData.IsLock()) return !1;
                ModelManager_1.ModelManager.HonamiStoryModel.ShowDiscardTips(this.Tgd.OperateData)
            } else
                for (const r of t)
                    if (r.IsLock()) return !1;
        return !0
    }
    OnHoverItem(t, i) {
        HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView() || this.Xpt && i === this.Xpt.GetPanelForHover() || ((t ?
                this.ASf : this.DSf)
            .GetOriginalItem()
            .SetUIParent(i), this.ASf.SetUiActive(t), this.DSf.SetUiActive(!t))
    }
    OnUnHover() {
        HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView() || (this.ASf.SetUiActive(!1), this.DSf.SetUiActive(!1))
    }
    OnClickedItem(t, i, e) {
        this.xSf = i, this.USf.SetUiActive(t), this.Xpt = e, t && e && this.USf.GetOriginalItem()
            .SetUIParent(e.GetPanelForHover())
    }
    RefreshSelectedUiItem() {
        var t;
        this.Xpt && this.Xpt.IsUiActiveInHierarchy() && !(this.xSf <= 0) && (t = this.Xpt.GetData()) ? this.USf
            .SetUiActive(t.GetIncId() === this.xSf) : this.USf.SetUiActive(!1)
    }
}
exports.HonamiStoryInteractController = HonamiStoryInteractController;
//# sourceMappingURL=HonamiStoryInteractController.js.map

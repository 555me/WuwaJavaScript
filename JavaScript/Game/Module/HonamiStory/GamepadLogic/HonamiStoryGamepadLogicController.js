"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryGamepadLogicController = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LguiEventSystemManager_1 = require("../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    HonamiStoryController_1 = require("../HonamiStoryController"),
    HonamiStoryDefine_1 = require("../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../HonamiStoryUtil"),
    HonamiStoryGamepadInteractController_1 = require("../View/Backpack/HonamiStoryGamepadInteractController");
class HonamiStoryGamepadLogicController {
    constructor() {
        this.ckm = void 0, this.SSf = void 0, this.fpf = -1, this.vzi = void 0, this.mkm = 1, this.wKs = -1, this
            .Zof = -1, this.Wee = new Map, this.U5c = new Map, this.fkm = new Map, this.MYl = Vector2D_1.Vector2D
            .Create()
    }
    InitInteract(t) {
        this.vzi || (this.vzi = new HonamiStoryGamepadInteractController_1.HonamiStoryGamepadInteractController)
    }
    RegisterPanel(t) {
        this.vzi.RegisterPanel(t)
    }
    RegisterBtnToGrid(t, e) {
        this.U5c.set(t, e)
    }
    RegisterItemToGrid(t, e) {
        this.fkm.set(t, e)
    }
    SetCurItem(t) {
        this.ckm = t, this.fpf = t?.GetData()
            ?.GetIncId() ?? -1
    }
    SetScrollingPosition(t) {
        this.Zof = t
    }
    GetCurItem() {
        return this.ckm
    }
    GetSelectItem() {}
    GetScrollingPosition() {
        return this.Zof
    }
    GetGridItemByAnyItem(t) {
        let e = void 0;
        return e = (e = this.U5c.get(t)) || this.fkm.get(t)
    }
    GetGridItemByBtnItem(t) {
        return this.U5c.get(t)
    }
    GetCurPanelIndex() {
        return this.mkm
    }
    GetInteractController() {
        return this.vzi
    }
    GetBackpackTypeByPanelIndex(t) {
        let e = -1;
        return 1 === t ? e = 3 : 2 === t ? e = this.IsInGame() ? 1 : 0 : 3 === t && (e = 2), e
    }
    IsInGame() {
        return HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon()
    }
    gpf() {
        var i = ControllerHolder_1.ControllerHolder.UiNavigationNewController.GetMouseViewportPosition();
        if (!i) return [-1, !1];
        let r = -1,
            o = !1;
        for (let t = 0, e = this.vzi.PanelBaseList.length; t < e; ++t) {
            var a = this.vzi.PanelBaseList[t],
                n = (this.MYl.Set(0, 0), a.GetRootItem()
                    .GetPositionInViewportWithPivot(!0, this.MYl.ToUeVector2D())),
                a = (this.MYl.Set(1, 1), a.GetRootItem()
                    .GetPositionInViewportWithPivot(!0, this.MYl.ToUeVector2D()));
            if (i.X < n.X) break;
            o = i.X <= a.X, r = t
        }
        return [r, o]
    }
    JumpToPrevPanelNew() {
        var [t, e] = this.gpf();
        let i = -1;
        i = e ? t - 1 < 0 ? this.vzi.PanelBaseList.length - 1 : t - 1 : t < 0 ? this.vzi.PanelBaseList.length - 1 :
            t;
        e = this.vzi.PanelBaseList[i];
        e && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationMousePositionForView(e
            .GetRootItem())
    }
    JumpToNextPanelNew() {
        var [t] = this.gpf(), t = t + 1 > this.vzi.PanelBaseList.length - 1 ? 0 : t + 1, t = this.vzi.PanelBaseList[
            t];
        t && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationMousePositionForView(t
            .GetRootItem())
    }
    SetPanelIndexByGridItem(t) {
        this.mkm = this.vzi.GetPanelIndexByGridItem(t);
        var e = t.GetData();
        this.wKs = e ? e.GetPosition() : t.GetEmptyPosition(), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "HonamiStory", 78, "当前导航到的Panel Index", ["panelIndex", this.mkm]), Log_1.Log.CheckDebug() && Log_1
            .Log.Debug("HonamiStory", 78, "当前导航到的Position", ["position", this.wKs])
    }
    SetFocusByGridItem(t) {
        t.Data && t.Data.GetIncId() === this.fpf && (t = t.GetBtnItem()) && ControllerHolder_1.ControllerHolder
            .UiNavigationNewController.SetNavigationMousePositionForView(t)
    }
    gkm(t) {
        let e = t[0];
        for (const i of t)
            if (void 0 !== i.GetItemGridItem()) {
                e = i;
                break
            } return e
    }
    SetFocusByCurPanelIndex() {
        var t = this.GetBackpackTypeByPanelIndex(this.mkm),
            e = this.Wee.get(this.mkm);
        e ? this.SetFocusByGridItem(e) : (e = this.vzi.GetGridItemListByBackpackType(t), (t = this.gkm(e)) && this
            .SetFocusByGridItem(t))
    }
    PickUp(t) {
        this.SSf = t.GetItemGridItem(), this.vzi.OnPickUp(t)
    }
    PutDown(t) {
        this.vzi.OnPutDown(t), this.SSf = void 0
    }
    Ckm() {
        var t = UiManager_1.UiManager.GetViewByName("HonamiStoryBackpackView"),
            t = (t && t.HideAllTips(), UiManager_1.UiManager.GetViewByName("HonamiStoryBackpackView"));
        t && t.HideAllTips()
    }
    Reset() {
        this.Cancel()
    }
    SwitchToKeyboardState() {
        this.Cancel()
    }
    SwitchToGamepadState(t = !1) {
        var e = 4 === ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState();
        ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetLockUseDragState(e), this.SetDefaultFocus(
            t)
    }
    CancelOperationByGamepad() {
        var t;
        this.SSf && (t = this.GetGridItemByAnyItem(this.SSf.GetRootItem())) && t.MarkUseCancel(), this.Cancel()
    }
    SetDefaultFocus(t = !1) {
        this.mkm = t ? 3 : 2, this.SetFocusByCurPanelIndex()
    }
    MSf() {
        var t;
        return !!this.ckm && !(!(t = LguiEventSystemManager_1.LguiEventSystemManager.GetPointerEventData(0)) || !
            HonamiStoryUtil_1.HonamiStoryUtil.CheckEventDataInItemViewport(t, this.ckm.GetRootItem(), !0))
    }
    Cancel() {
        var t;
        this.SSf && (t = this.GetGridItemByAnyItem(this.SSf.GetRootItem())) && this.SetPanelIndexByGridItem(t), this
            .Ckm(), this.vzi.Reset(), this.MSf() ? this.TriggerCurItemEnterGrid() : (this.ckm = void 0, this.fpf = -
                1), this.SSf = void 0
    }
    Discard() {
        var t, e;
        this.ckm && (t = this.ckm.GetData()) && (e = 1 === this.ckm.GetBackpackType() ? 2 : 4, 0 < ModelManager_1
            .ModelManager.HonamiStoryModel.GetBackPackData(3)
            .GetCapacity() ? ModelManager_1.ModelManager.HonamiStoryModel.SetItemIntoBag(t, e, 3) &&
            ModelManager_1.ModelManager.HonamiStoryModel.SetBackpackLogicState(0) : (HonamiStoryController_1
                .HonamiStoryController.RequestDiscardItem(t, e), ModelManager_1.ModelManager.HonamiStoryModel
                .SetBackpackLogicState(0)))
    }
    SellSingleOne() {
        var t, e;
        this.ckm && (t = this.ckm.GetData()) && (e = 0 === this.ckm.GetBackpackType() ? 1 : 4, ModelManager_1
            .ModelManager.HonamiStoryModel.SellSingleItem(t, e)
            .then(t => {
                t && ModelManager_1.ModelManager.HonamiStoryModel.SetBackpackLogicState(0)
            }))
    }
    QuickEquipOn() {
        var t, e, i;
        this.ckm && (t = this.ckm.GetData()) && (e = this.ckm.GetBackpackType(), i = t.GetPosition(), 1 === e ||
            0 === e ? 1 === t.GetItemType() ? ModelManager_1.ModelManager.HonamiStoryModel
            .QuickEquipFromBackpack(t, i) || ControllerHolder_1.ControllerHolder.ScrollingTipsController
            .ShowTipsByTextId("HonamiStory_ShowTips_CantQuickEquip") : ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("HonamiStory_CantEquipNormalItem") : 2 === e &&
            ModelManager_1.ModelManager.HonamiStoryModel.QuickPickUpFromPickUpBox(t, i))
    }
    QuickEquipOff() {
        var t, e;
        this.ckm && (t = this.ckm.GetData()) && (e = this.IsInGame() ? 2 : 1, ModelManager_1.ModelManager
            .HonamiStoryModel.SetItemIntoBag(t, 4, e) || ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("HonamiStory_NoEnoughSpace"))
    }
    async SetLockStatus() {
        var t, e, i, r;
        this.ckm && (t = this.ckm.GetData()) && (e = this.ckm.GetBackpackType(), i = t.IsLock(), r =
            HonamiStoryDefine_1.HonamiBackpackTypeMap.get(e), await HonamiStoryController_1
            .HonamiStoryController.RequestHonamiStoryLockItem(t.GetIncId(), r, !i), t.SetIsLock(!i), r =
            ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()) && r.RefreshItemLockState(t, e)
    }
    Collect() {
        var t, e;
        this.ckm && (t = this.ckm.GetData()) && (e = t.GetPosition(), ModelManager_1.ModelManager.HonamiStoryModel
            .QuickPickUpFromPickUpBox(t, e))
    }
    TriggerCurItemEnterGrid() {
        var t;
        this.ckm && (t = this.GetGridItemByAnyItem(this.ckm.GetRootItem())) && t.TriggerOnEnterGridCb()
    }
}
exports.HonamiStoryGamepadLogicController = HonamiStoryGamepadLogicController;
//# sourceMappingURL=HonamiStoryGamepadLogicController.js.map

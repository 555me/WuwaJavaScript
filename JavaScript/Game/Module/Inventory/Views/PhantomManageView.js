"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManageView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    FilterEntrance_1 = require("../../Common/FilterSort/Filter/View/FilterEntrance"),
    ItemTipsUtilTool_1 = require("../../Common/ItemTips/ItemTipsUtilTool"),
    ItemTipsWithButton_1 = require("../../Common/ItemTips/ItemTipsWithButton"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    PhantomManageMediumItemGrid_1 = require("./PhantomManageMediumItemGrid"),
    PhantomManageViewModel_1 = require("./PhantomManageViewModel"),
    EMPTY_SELECT_TIPS_TEXT_ID = "PhantomManage_Tips01";
class PhantomManageView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Urd = 0, this.r_u = 0, this.z3u = void 0, this.w1c = [], this.yil = void 0,
            this.A1c = void 0, this.vpt = void 0, this.lqe = void 0, this.vxt = void 0, this.J3u = void 0, this
            .Z3u = void 0, this.nmC = !1, this.fTu = t => {
                0 === t && this.zao()
            }, this.SortViewDataSelectOn = (t, i) => {
                t = this.vRu(t) ? 1 : 0;
                return (this.vRu(i) ? 1 : 0) - t
            }, this.FNt = (t, i, e) => {
                var r = this.yil.GetSelectSet();
                void 0 !== r && 0 < r.size && t.sort(this.SortViewDataSelectOn), this.w1c = t, this.A1c
                    .RefreshByData(t), this.vxt.SetVisible(0 < this.w1c.length), this.GetItem(16)
                    .SetUIActive(this.w1c.length <= 0), this.w1c.length <= 0 || 0 < this.Urd && this.Brd() || (
                        r = this.w1c[0], this.e4u(r.GetUniqueId()), this.C4e(r))
            }, this.I3a = i => {
                this.zao();
                for (let t = 0; t < this.w1c.length; t++)
                    if (i === this.w1c[t].GetUniqueId()) return void this.A1c.RefreshGridProxy(t)
            }, this.GGu = i => {
                for (let t = 0; t < this.w1c.length; t++) {
                    var e = this.w1c[t].GetUniqueId();
                    i.includes(e) && this.A1c.RefreshGridProxy(t)
                }
                this.zao()
            }, this.VJu = t => {
                this.e4u(t.GetUniqueId()), this.C4e(t)
            }, this.vRu = t => {
                return this.yil.GetSelectSet()
                    .has(t.GetUniqueId())
            }, this.t4u = t => t.GetUniqueId() === this.r_u, this.X8a = (t, i, e) => i, this.Kwi = t => {
                t = t.Data;
                this.yil.SwitchSelectState(t.GetUniqueId(), !1), this.e4u(t.GetUniqueId()), this.sbi(t)
            }, this.sGe = () => {
                var t = new PhantomManageMediumItemGrid_1.PhantomManageMediumItemGrid;
                return t.SetUseFixedAsync(!0), t.BindOnExtendToggleStateChanged(this.Kwi), t
                    .BindOnCanExecuteChange(this.X8a), t
            }, this.LGu = () => {
                this.CloseMe()
            }, this.FGu = t => {
                if (1 === t) {
                    for (const i of this.w1c) this.yil.SetSelectState(i.GetUniqueId(), !0);
                    this.A1c.RefreshAllGridProxies()
                } else this.NGu()
            }, this.NGu = () => {
                for (const t of this.yil.GetSelectSet()) this.yil.SetSelectState(t, !1);
                this.A1c.RefreshAllGridProxies(), this.GetExtendToggle(12)
                    .SetToggleState(0)
            }, this.HGu = () => {
                1 !== this.i4u() ? this.r4u() : this.o4u(!0)
            }, this.VGu = () => {
                2 !== this.i4u() ? this.n4u() : this.o4u(!1)
            }, this.n4u = () => {
                var t = this.yil.GetSelectSet();
                t.size <= 0 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                        EMPTY_SELECT_TIPS_TEXT_ID) : this.s4u(t) ? ((t = new ConfirmBoxDefine_1
                            .ConfirmBoxDataNew(331))
                        .FunctionMap.set(2, () => {
                            this.jGu()
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) :
                    this.jGu()
            }, this.mGu = () => {
                UiManager_1.UiManager.IsViewOpen("PhantomManageConfigView") || UiManager_1.UiManager.IsViewHide(
                    "PhantomManageConfigView") ? UiManager_1.UiManager.CloseView("PhantomManageConfigView",
                    this.$Gu) : this.$Gu(!0)
            }, this.$Gu = t => {
                t && ControllerHolder_1.ControllerHolder.InventoryController.OpenManageConfigView()
            }, this.C_C = () => {
                ControllerHolder_1.ControllerHolder.CalabashController.JumpToCalabashRootView(
                    "VisionRecoveryTabView")
            }, this.p_C = () => {
                UiManager_1.UiManager.OpenView("PhantomSmartDiscardPopupView", void 0, (t, i) => {
                    let e = void 0;
                    UiManager_1.UiManager.IsViewOpen("PhantomManageView") ? e = UiManager_1.UiManager
                        .GetViewByName("PhantomManageView") : UiManager_1.UiManager.IsViewOpen(
                            "InventoryView") && (e = UiManager_1.UiManager.GetViewByName(
                            "InventoryView")), e && e.AddChildViewById(i)
                })
            }, this.smC = t => {
                this.nmC = 1 === t, this.d4e(), this.zao()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UILoopScrollViewComponent],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIButtonComponent],
            [10, UE.UITexture],
            [11, UE.UIButtonComponent],
            [12, UE.UIExtendToggle],
            [13, UE.UIButtonComponent],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIButtonComponent],
            [18, UE.UIButtonComponent],
            [19, UE.UIExtendToggle]
        ], this.BtnBindInfo = [
            [9, this.LGu],
            [12, this.FGu],
            [13, this.NGu],
            [11, this.mGu],
            [17, this.p_C],
            [18, this.C_C],
            [19, this.smC]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.J3u = new ButtonItem_1.ButtonItem, this.Z3u = new ButtonItem_1.ButtonItem, this.J3u.SetFunction(
            this.HGu), this.Z3u.SetFunction(this.VGu), t.push(this.J3u.CreateThenShowByActorAsync(this
            .GetItem(15)
            .GetOwner())), t.push(this.Z3u.CreateThenShowByActorAsync(this.GetItem(14)
            .GetOwner())), this.vxt = new ItemTipsWithButton_1.ItemTipsWithButtonComponent, t.push(this.vxt
            .CreateByActorAsync(this.GetItem(7)
                .GetOwner())), await Promise.all(t)
    }
    OnStart() {
        this.yil = new PhantomManageViewModel_1.PhantomManageViewModel, this.yil.Bind(this.fTu), this.A1c =
            new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(4), this.GetItem(5)
                .GetOwner(), this.sGe), PhantomManageMediumItemGrid_1.PhantomManageMediumItemGrid
            .CallbackCheckTips = this.t4u, PhantomManageMediumItemGrid_1.PhantomManageMediumItemGrid
            .CallbackCheckSelect = this.vRu, PhantomManageMediumItemGrid_1.PhantomManageMediumItemGrid
            .CallbackListenerFocus = this.VJu, this.vpt = new FilterEntrance_1.FilterEntrance(this.GetItem(8),
                this.FNt), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(1)), this.lqe
            .SetHelpBtnActive(!1), this.lqe.SetCloseBtnShowState(!1)
    }
    OnBeforeShow() {
        this.Urd = this.OpenParam ?? 0;
        var t = 0 < this.Urd ? ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(this.Urd) : void 0;
        this.r_u = t ? this.Urd : 0, this.SetButtonUiActive(11, !1), this.SCi(), this.MpC(), this.d4e(), this
            .zao()
    }
    MpC() {
        for (const t of Array.from(this.yil.GetSelectSet()))
            if (!ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(t)) {
                this.yil.GetSelectSet()
                    .clear();
                break
            }
    }
    OnBeforeDestroy() {
        this.yil.UnBind(this.fTu), this.yil.ClearSelectSet(), this.jJu()
    }
    SCi() {
        var t = ConfigManager_1.ConfigManager.InventoryConfig.GetItemMainTypeConfig(3)
            .PackageId,
            t = ConfigManager_1.ConfigManager.InventoryConfig.GetPackageConfig(t),
            i = ModelManager_1.ModelManager.InventoryModel.GetItemDataBaseByMainType(3)
            .size,
            t = t.Capacity,
            e = this.GetText(2);
        t <= i ? e.SetText(`<color=red>${i}</color>/` + t) : e.SetText(i + "/" + t)
    }
    d4e() {
        var t = ModelManager_1.ModelManager.InventoryModel.GetItemDataBaseByMainType(3);
        let i = Array.from(t);
        this.nmC || (i = i.filter(t => {
            t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(t
        .GetUniqueId());
            return !!t && t.GetVisionNoCultivated()
        })), this.vpt.UpdateDataWithConfig(43, 4, i)
    }
    sbi(t) {
        this.C4e(t), this.BNe(t), this.bGt(t), this.Gxc(t)
    }
    C4e(t) {
        var i = t.GetConfigId(),
            t = t.GetUniqueId(),
            i = ItemTipsUtilTool_1.ItemTipsComponentUtilTool.GetTipsDataById(i, t);
        i ? (this.vxt.RefreshTips(i), this.vxt.SetVisible(!0)) : this.vxt.SetVisible(!1), this.vxt
            .SetTipsComponentLockButton(!1)
    }
    BNe(t) {
        var i = ModelManager_1.ModelManager.InventoryModel,
            e = t.GetConfigId(),
            t = t.GetUniqueId(),
            e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e);
        e && 1 === e.RedDotDisableRule && i.RemoveRedDotAttributeItem(t), i.SaveNewAttributeItemUniqueIdList(),
            i.SaveRedDotAttributeItemUniqueIdList()
    }
    bGt(t) {
        ModelManager_1.ModelManager.InventoryModel.RemoveNewAttributeItem(t.GetUniqueId())
    }
    Gxc(t) {
        t = this.w1c.indexOf(t);
        this.A1c.IsGridDisplaying(t) && this.A1c.RefreshGridProxy(t)
    }
    zao() {
        var t = this.i4u(),
            t = (this.z3u = t, 1 === this.z3u ? "PhantomManage_UnLock" : "PhantomManage_Lock"),
            t = (this.J3u.SetLocalTextNew(t), 2 === this.z3u ? "PhantomManage_Reset" : "PhantomManage_Discard");
        this.Z3u.SetLocalTextNew(t)
    }
    Brd() {
        var i = this.Urd;
        for (let t = this.Urd = 0; t < this.w1c.length; t++) {
            var e = this.w1c[t];
            if (e.GetUniqueId() === i) return this.A1c.RefreshGridProxy(t), this.sbi(e), this.A1c
                .ScrollToGridIndex(t), !0
        }
        return !1
    }
    e4u(t) {
        var i = this.r_u;
        this.r_u = t;
        for (let t = 0; t < this.w1c.length; t++) {
            var e = this.w1c[t].GetUniqueId();
            i !== e && this.r_u !== e || this.A1c.RefreshGridProxy(t)
        }
    }
    i4u() {
        var i = this.yil.GetSelectSet();
        if (0 !== i.size) {
            let t = void 0;
            for (const r of i) {
                var e = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(r)
                    .GetFunctionValueType();
                if (void 0 === t) t = e;
                else if (e !== t) return
            }
            return t
        }
    }
    s4u(t) {
        if (0 !== t.size)
            for (const i of t)
                if (1 === ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(i)
                    .GetFunctionValueType()) return !0;
        return !1
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueChange, this.I3a), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnItemFuncValueBatchChange, this.GGu)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueChange, this.I3a),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnItemFuncValueBatchChange, this.GGu)
    }
    jJu() {
        var t = {
            ConfigId: ModelManager_1.ModelManager.InventoryModel.GetFilterIdConst(),
            SelectRuleMap: new Map
        };
        ModelManager_1.ModelManager.FilterModel.SetFilterConfigData(4, 43, t, "")
    }
    async jGu() {
        var t = this.yil.GetSelectSet(),
            t = Array.from(t);
        await ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(t, Protocol_1
                .Aki.Protocol.Fxu.Proto_Disuse) && ScrollingTipsController_1.ScrollingTipsController
            .ShowTipsByTextId("PhantomProject_Warning07")
    }
    async r4u() {
        var t = this.yil.GetSelectSet();
        t.size <= 0 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
            EMPTY_SELECT_TIPS_TEXT_ID) : (t = Array.from(t), await ControllerHolder_1.ControllerHolder
            .InventoryController.PhantomFuncValueBatchRequest(t, Protocol_1.Aki.Protocol.Fxu.Z6n) &&
            ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("PhantomProject_Warning05"))
    }
    async o4u(t) {
        var i = this.yil.GetSelectSet();
        i.size <= 0 ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
            EMPTY_SELECT_TIPS_TEXT_ID) : (i = Array.from(i), await ControllerHolder_1.ControllerHolder
            .InventoryController.PhantomFuncValueBatchRequest(i, Protocol_1.Aki.Protocol.Fxu.UTs) && (i =
                t ? "PhantomProject_Warning06" : "PhantomProject_Warning08", ScrollingTipsController_1
                .ScrollingTipsController.ShowTipsByTextId(i)))
    }
}
exports.PhantomManageView = PhantomManageView;
//# sourceMappingURL=PhantomManageView.js.map

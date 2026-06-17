"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRefineBatchResultViewData = exports.VisionRefineSubResultView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    VisionRefineAttributeItem_1 = require("./VisionRefineAttributeItem"),
    VisionRefineSlotItem_1 = require("./VisionRefineSlotItem"),
    HAVE_AVAILABLE_ATTR_TEXT_ID = "Text_Refresh_HaveAvailableAttr";
class VisionRefineSubResultView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.B1c = void 0, this.pRg = void 0, this.vRg = void 0, this.ohd = void 0, this
            .nhd = void 0, this.OWe = () => new VisionRefineAttributeItem_1.VisionRefineAttributeItem, this
            .rki = () => {
                var i = this.OpenParam;
                this.LMC(i.LeftAttrList) < this.LMC(i.RightAttrList) ? ((i = new ConfirmBoxDefine_1
                            .ConfirmBoxDataNew(476))
                        .FunctionMap.set(2, () => {
                            this.t2g()
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) :
                    ModelManager_1.ModelManager.PhantomBattleModel.PhantomRefineRejectIgnore ? this.t2g() : ((
                            i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(500))
                        .FunctionMap.set(2, () => {
                            this.t2g()
                        }), i.HasToggle = !0, i.ToggleTextKey = "PhantomProject_CommonText", i
                        .SetToggleFunction(i => ModelManager_1.ModelManager.PhantomBattleModel
                            .PhantomRefineRejectIgnore = i), ControllerHolder_1.ControllerHolder
                        .ConfirmBoxController.ShowConfirmBoxNew(i))
            }, this.p5t = () => {
                var i;
                ModelManager_1.ModelManager.PhantomBattleModel.PhantomRefineAcceptIgnore ? this.i2g() : ((i =
                        new ConfirmBoxDefine_1.ConfirmBoxDataNew(495))
                    .FunctionMap.set(2, () => {
                        this.i2g()
                    }), i.HasToggle = !0, i.ToggleTextKey = "PhantomProject_CommonText", i
                    .SetToggleFunction(i => ModelManager_1.ModelManager.PhantomBattleModel
                        .PhantomRefineAcceptIgnore = i), ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(i))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var i, e, t = this.OpenParam;
        this.B1c = new VisionRefineSlotItem_1.VisionRefineSlotItem, await this.B1c.CreateThenShowByActorAsync(
                this.GetItem(0)
                .GetOwner()), this.B1c.SetBtnInteractive(!1), void 0 === t.UniqueId ? this.B1c.SetUiActive(!1) :
            (this.B1c.SetUiActive(!0), i = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomDataBase(t
                    .UniqueId), e = ModelManager_1.ModelManager.InventoryModel.GetPhantomItemData(t.UniqueId),
                this.B1c.RefreshByData(e, !0, i.GetCost())), this.pRg = new GenericLayout_1.GenericLayout(this
                .GetVerticalLayout(1), this.OWe), await this.pRg.RefreshByDataAsync(t.LeftAttrList), this.vRg =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.OWe, this.GetItem(3)
                ?.GetOwner()), await this.vRg.RefreshByDataAsync(t.RightAttrList), this.ohd =
            new VisionRefineBatchResultButton, this.ohd.OnClickCallback = this.rki, await this.ohd
            .CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner()), this.ohd.SetText("Text_Cancel_Text"), this.nhd =
            new VisionRefineBatchResultButton, this.nhd.OnClickCallback = this.p5t, await this.nhd
            .CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner()), this.nhd.SetText("Text_Confirm_Text"), t.ConfirmTipTextId && LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(6), t.ConfirmTipTextId), this.P4p(t)
    }
    P4p(i) {
        var e;
        i.HasRecommendData ? (e = this.LMC(i.LeftAttrList), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7),
                HAVE_AVAILABLE_ATTR_TEXT_ID, e), this.GetText(7)
            ?.SetUIActive(!0), e = this.LMC(i.RightAttrList), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(8), HAVE_AVAILABLE_ATTR_TEXT_ID, e), this.GetText(8)
            ?.SetUIActive(!0)) : (this.GetText(7)
            ?.SetUIActive(!1), this.GetText(8)
            ?.SetUIActive(!1))
    }
    LMC(i) {
        let e = 0;
        for (const t of i) t.IsRecommend && e++;
        return e
    }
    async t2g() {
        var i = this.OpenParam;
        i.OnClickCancel && await i.OnClickCancel(), this.CloseMe()
    }
    async i2g() {
        var i, e = this.OpenParam,
            t = e.UniqueId;
        void 0 !== t && (void 0 === (i = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(t)) ?
            Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 75,
                "Proto_PhantomPolishResponse.Proto_UpdateInfo为空") : (i.CanLock() && !i.GetIsLock() &&
                ControllerHolder_1.ControllerHolder.InventoryController.ItemLockRequest(t, !0), e
                .OnClickConfirm && await e.OnClickConfirm(), this.CloseMe()))
    }
}
exports.VisionRefineSubResultView = VisionRefineSubResultView;
class VisionRefineBatchResultViewData {
    constructor() {
        this.OnClickConfirm = void 0, this.OnClickCancel = void 0, this.LeftAttrList = [], this.RightAttrList = [],
            this.UniqueId = void 0, this.ConfirmTipTextId = void 0, this.HasRecommendData = !1
    }
}
exports.VisionRefineBatchResultViewData = VisionRefineBatchResultViewData;
class VisionRefineBatchResultButton extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickCallback = void 0, this.eTt = () => {
            void 0 !== this.OnClickCallback && this.OnClickCallback()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.eTt]
        ]
    }
    SetText(i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i)
    }
}
//# sourceMappingURL=VisionRefineSubResultView.js.map

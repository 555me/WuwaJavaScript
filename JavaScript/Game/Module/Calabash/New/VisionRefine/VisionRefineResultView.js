"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VisionRefineResultView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ItemController_1 = require("../../../Item/ItemController"),
    VisionIntensifyView_1 = require("../../../Phantom/Vision/View/VisionIntensifyView"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    VisionRecoverySlotGridItem_1 = require("../VisionRecovery/VisionRecoverySlotGridItem");
class VisionRefineResultView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.c3a = void 0, this.qGe = [], this.OnCloseCallback = void 0, this.m3a = () => {
            return new VisionRecoverySlotGridItem_1.VisionRecoverySlotGridItem(this.zvt, !1)
        }, this.D1c = () => {
            this.CloseMe(this.OnCloseCallback)
        }, this.JEd = () => {
            var i;
            1 === this.qGe.length && ((i = new VisionIntensifyView_1.VisionIntensifyViewPassData)
                .UniqueId = this.qGe[0].GetUniqueId(), UiManager_1.UiManager.OpenView(
                    "VisionIntensifyView", i), this.CloseMe(i => {
                    void 0 !== this.OnCloseCallback && this.OnCloseCallback(i)
                }))
        }, this.zvt = (i, e) => {
            void 0 !== e && ItemController_1.ItemController.OpenItemTipsByItemUid(e.GetUniqueId(), e
                .GetConfigId())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIGridLayout],
            [3, UE.UIItem],
            [4, UE.UIGridLayout],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UITexture],
            [10, UE.UIText],
            [11, UE.UIText]
        ], this.BtnBindInfo = [
            [7, this.JEd],
            [1, this.D1c],
            [6, this.D1c]
        ]
    }
    async OnBeforeStartAsync() {
        this.GetItem(3)
            .SetUIActive(!1), this.GetGridLayout(4)
            .RootUIComp.SetUIActive(!1), this.GetGridLayout(2)
            .SetAlign(1);
        var i = this.OpenParam,
            e = (this.ZEd(i.ShowTips), i.Response),
            o = i.ResponseBatch;
        let t = !1;
        if (void 0 !== e && void 0 !== e.xPs) this.qGe.push(ModelManager_1.ModelManager.InventoryModel
            .GetPhantomItemDataByPhantomItem(e.xPs)), t = !0;
        else if (void 0 !== o && 0 !== o.RSg.length) {
            for (const r of o.RSg) this.qGe.push(ModelManager_1.ModelManager.InventoryModel
                .GetPhantomItemDataByPhantomItem(r));
            t = !0
        }
        t ? (this.c3a = new GenericLayout_1.GenericLayout(this.GetGridLayout(2), this.m3a, this.GetItem(0)
                .GetOwner()), await this.c3a.RefreshByDataAsync(this.qGe), void 0 !== i.PropIndexId ? (this
                .GetItem(8)
                ?.SetUIActive(!0), e = ConfigManager_1.ConfigManager.PropertyIndexConfig
                .GetPropertyIndexInfo(i.PropIndexId), this.GetText(10)
                .ShowTextNew(e.Name), this.SetTextureShowUntilLoaded(e.Icon, this.GetTexture(9))) : this
            .GetItem(8)
            ?.SetUIActive(!1)) : Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 75,
            "Proto_UpdateInfo为空")
    }
    OnAfterShow() {
        var i = [];
        for (const t of this.qGe) {
            var e = t.GetUniqueId(),
                o = ModelManager_1.ModelManager.InventoryModel.GetAttributeItemData(e);
            void 0 === o ? Log_1.Log.CheckError() && Log_1.Log.Error("Calabash", 75,
                "Proto_PhantomPolishResponse.Proto_UpdateInfo为空") : o.CanLock() && !o.GetIsLock() && i.push(
                e)
        }
        0 < i.length && this._6g(i)
    }
    async _6g(i) {
        await ControllerHolder_1.ControllerHolder.InventoryController.PhantomFuncValueBatchRequest(i, Protocol_1
            .Aki.Protocol.Fxu.Z6n) ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
            "ItemLockSuccess") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
            "EchoAbandonToLock"), await this.c3a.RefreshByDataAsync(this.qGe)
    }
    ZEd(i) {
        this.GetItem(5)
            .SetUIActive(i), this.GetButton(1)
            .SetSelfInteractive(!i)
    }
}
exports.VisionRefineResultView = VisionRefineResultView;
//# sourceMappingURL=VisionRefineResultView.js.map

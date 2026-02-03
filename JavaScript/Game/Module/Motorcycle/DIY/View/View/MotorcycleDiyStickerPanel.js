"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyStickerPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    MotorcycleDiyOutlookBoxItem_1 = require("../../Item/MotorcycleDiyOutlookBoxItem"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine");
class MotorcycleDiyStickerPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Wyf = void 0, this.Qyf = () => {
            return new MotorcycleDiyOutlookBoxItem_1.MotorcycleDiyOutlookBoxItem
        }, this.Byf = () => {
            ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo();
            UiManager_1.UiManager.OpenView("MotorcycleDiyRootView", {
                OpenTabView: "MotorcycleDiyStickerTabView",
                PartTabIndex: 1,
                IsNeedResetMotor: !0
            })
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIHorizontalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Byf]
        ]
    }
    OnStart() {
        this.Wyf = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.Qyf, this.GetItem(4).GetOwner())
    }
    Refresh(e) {
        e = e.map((e, t) => new MotorcycleDiyDefine_1.MotorcycleDiyOutlookBoxItemData(2, e, t));
        this.Wyf.RefreshByData(e), this.GetItem(5).SetUIActive(ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewStickerByAnyPart())
    }
}
exports.MotorcycleDiyStickerPanel = MotorcycleDiyStickerPanel;
//# sourceMappingURL=MotorcycleDiyStickerPanel.js.map
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleDiyDecoratePanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    MotorcycleDiyOutlookBoxItem_1 = require("../../Item/MotorcycleDiyOutlookBoxItem"),
    MotorcycleDiyDefine_1 = require("../../MotorcycleDiyDefine");
class MotorcycleDiyDecoratePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.aSf = void 0, this.hSf = () => {
            return new MotorcycleDiyOutlookBoxItem_1.MotorcycleDiyOutlookBoxItem
        }, this.Yyf = () => {
            ModelManager_1.ModelManager.MotorcycleDiyModel.ResetSelectedItemInfo();
            UiManager_1.UiManager.OpenView("MotorcycleDiyRootView", {
                OpenTabView: "MotorcycleDiyDecorationTabView",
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
            [5, UE.UIItem],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Yyf]
        ]
    }
    OnStart() {
        this.aSf = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3), this.hSf, this.GetItem(4)
            .GetOwner()), this.SetEditable(!0)
    }
    Refresh(e) {
        e = e.map((e, t) => new MotorcycleDiyDefine_1.MotorcycleDiyOutlookBoxItemData(3, e, t));
        this.aSf.RefreshByData(e), this.GetItem(5)
            .SetUIActive(ModelManager_1.ModelManager.MotorcycleDiyModel.RedDotHasNewDecorationByAnyPart())
    }
    SetEditable(e) {
        this.GetItem(6)
            .SetUIActive(!e)
    }
}
exports.MotorcycleDiyDecoratePanel = MotorcycleDiyDecoratePanel;
//# sourceMappingURL=MotorcycleDiyDecoratePanel.js.map

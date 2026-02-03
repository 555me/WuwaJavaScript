"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeNodeListSubItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MotorcycleTechTreeNodeItem_1 = require("./MotorcycleTechTreeNodeItem");
class MotorcycleTechTreeNodeListSubItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.lmf = void 0, this.sGe = () => new MotorcycleTechTreeNodeItem_1.MotorcycleTechTreeNodeItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.lmf = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.sGe, this.GetItem(2).GetOwner()), this.GetItem(1).SetUIActive(!1)
    }
    async RefreshAsync(e) {
        const r = [];
        e.forEach((e, t) => {
            e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(e);
            e && r.push(e)
        }), await this.lmf.RefreshByDataAsync(r)
    }
    GetSubLayoutItemList() {
        return this.lmf.GetLayoutItemList()
    }
}
exports.MotorcycleTechTreeNodeListSubItem = MotorcycleTechTreeNodeListSubItem;
//# sourceMappingURL=MotorcycleTechTreeNodeListSubItem.js.map
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTechTreeComStyleItem2 = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MotorcycleTechTreeComNodeItem_1 = require("./MotorcycleTechTreeComNodeItem"),
    LEFT_NODE_MAX_COUNT = 4;
class MotorcycleTechTreeComStyleItem2 extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.cNC = void 0, this.dNC = void 0, this.mNC = [], this.gNC = [], this.fNC = () => {
            return new MotorcycleTechTreeComNodeItem_1.MotorcycleTechTreeComNodeItem
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIVerticalLayout],
            [1, UE.UIItem],
            [2, UE.UIVerticalLayout],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.cNC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.fNC), this.dNC = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.fNC)
    }
    SetNodeClick(e) {
        var t = this.cNC?.GetLayoutItemList(),
            o = this.dNC?.GetLayoutItemList();
        if (t)
            for (const i of t) i.OnClickToggleBack = e;
        if (o)
            for (const r of o) r.OnClickToggleBack = e
    }
    GetGuideNodeItem(e) {
        var t = this.cNC?.GetLayoutItemList();
        return t && e < t.length || (e = e - (t?.length ?? 0), (t = this.dNC?.GetLayoutItemList()) && 0 <= e && e < t.length) ? t[e] : void 0
    }
    async RefreshCommonNodeItemAsync(e) {
        this.mNC = [], this.gNC = [];
        for (const o of e) {
            var t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(o);
            t && (this.mNC.length < LEFT_NODE_MAX_COUNT ? this.mNC : this.gNC).push(t)
        }
        e = [this.cNC.RefreshByDataAsync(this.mNC), this.dNC.RefreshByDataAsync(this.gNC)];
        await Promise.all(e)
    }
}
exports.MotorcycleTechTreeComStyleItem2 = MotorcycleTechTreeComStyleItem2;
//# sourceMappingURL=MotorcycleTechTreeComStyleItem2.js.map
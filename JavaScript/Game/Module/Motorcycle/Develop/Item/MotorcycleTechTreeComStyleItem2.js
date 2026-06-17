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
        super(...arguments), this.V8C = void 0, this.H8C = void 0, this.j8C = [], this.$8C = [], this.W8C =
        () => {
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
        this.V8C = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0), this.W8C), this.H8C =
            new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2), this.W8C)
    }
    SetNodeClick(e) {
        var t = this.V8C?.GetLayoutItemList(),
            o = this.H8C?.GetLayoutItemList();
        if (t)
            for (const i of t) i.OnClickToggleBack = e;
        if (o)
            for (const r of o) r.OnClickToggleBack = e
    }
    GetGuideNodeItem(e) {
        var t = this.V8C?.GetLayoutItemList();
        return t && e < t.length || (e = e - (t?.length ?? 0), (t = this.H8C?.GetLayoutItemList()) && 0 <= e &&
            e < t.length) ? t[e] : void 0
    }
    async RefreshCommonNodeItemAsync(e) {
        this.j8C = [], this.$8C = [];
        for (const o of e) {
            var t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTechNodeById(o);
            t && (this.j8C.length < LEFT_NODE_MAX_COUNT ? this.j8C : this.$8C)
                .push(t)
        }
        e = [this.V8C.RefreshByDataAsync(this.j8C), this.H8C.RefreshByDataAsync(this.$8C)];
        await Promise.all(e)
    }
}
exports.MotorcycleTechTreeComStyleItem2 = MotorcycleTechTreeComStyleItem2;
//# sourceMappingURL=MotorcycleTechTreeComStyleItem2.js.map

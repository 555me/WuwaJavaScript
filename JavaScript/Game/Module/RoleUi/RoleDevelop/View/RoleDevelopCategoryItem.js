"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopCategoryItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class RoleDevelopCategoryItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.WYl = void 0, this.chC = void 0, this.gke = () => this.chC?.
            (this.Pe) ?? !0, this.kqe = () => {
                this.WYl?.(this.Pe)
            }
    }
    get CategoryType() {
        return this.Pe.CategoryType
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(this.gke)
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(1, t)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            .SetToggleStateForce(0, t)
    }
    Refresh(t, e, i) {
        this.Pe = t, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.CategoryName)
    }
    RefreshHint(t, e) {
        this.GetItem(2)
            ?.SetUIActive(t), this.GetItem(3)
            ?.SetUIActive(e)
    }
    GetKey(t, e) {
        return t.CategoryType
    }
    SetToggleCallback(t) {
        this.WYl = t
    }
    SetCanExecuteCallback(t) {
        this.chC = t
    }
}
exports.RoleDevelopCategoryItem = RoleDevelopCategoryItem;
//# sourceMappingURL=RoleDevelopCategoryItem.js.map

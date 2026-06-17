"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoOptionItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class FightPhotoOptionItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnToggleClick = t => {}, this.kqe = () => {
            this.OnToggleClick(this.Pe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(t, i, e) {
        this.Pe = t, this.SetTextureByPath(t.Picture, this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(
            this.GetText(2), t.Name)
    }
    OnSelected(t) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(1)
    }
    OnDeselected(t) {
        this.GetExtendToggle(0)
            ?.SetToggleStateForce(0)
    }
    GetKey(t, i) {
        return t.Id
    }
}
exports.FightPhotoOptionItem = FightPhotoOptionItem;
//# sourceMappingURL=FightPhotoOptionItem.js.map

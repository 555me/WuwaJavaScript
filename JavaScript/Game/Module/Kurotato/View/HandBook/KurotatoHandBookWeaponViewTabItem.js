"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoHandBookWeaponViewTabItem = void 0;
const UE = require("ue"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    KurotatoDefine_1 = require("../../KurotatoDefine");
class KurotatoHandBookWeaponViewTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Esc = 0, this.OnToggleCallBack = void 0, this.kqe = () => {
            this.OnToggleCallBack && this.OnToggleCallBack(this.Esc)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(t, e, o) {
        this.Esc = t;
        t = KurotatoDefine_1.kurotatoHandBookTabName[t];
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t), this.Ovt(), this.K8e()
    }
    OnBeforeDestroy() {
        this.Ovt()
    }
    K8e() {
        var t = 0 === this.Esc ? "RedDotKurotatoWeapon" : "RedDotKurotatoProp";
        RedDotController_1.RedDotController.BindRedDot(t, this.GetItem(2))
    }
    Ovt() {
        var t = 0 === this.Esc ? "RedDotKurotatoWeapon" : "RedDotKurotatoProp";
        RedDotController_1.RedDotController.UnBindRedDot(t)
    }
    SetToggleState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(t)
    }
    OnSelected(t) {
        this.SetToggleState(!0)
    }
    OnDeselected(t) {
        this.SetToggleState(!1)
    }
}
exports.KurotatoHandBookWeaponViewTabItem = KurotatoHandBookWeaponViewTabItem;
//# sourceMappingURL=KurotatoHandBookWeaponViewTabItem.js.map

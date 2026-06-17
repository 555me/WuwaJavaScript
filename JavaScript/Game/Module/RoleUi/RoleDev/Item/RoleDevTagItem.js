"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevTagItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class RoleDevTagItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    SetData(e) {
        let t = "";
        switch (e) {
            case 0:
                t = "RoleProject_Prospect";
                break;
            case 1:
                t = "RoleProject_Review";
                break;
            case 2:
                t = "RoleProject_Popular";
                break;
            default:
                return void this.SetUiActive(!1)
        }
        this.SetUiActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t)
    }
}
exports.RoleDevTagItem = RoleDevTagItem;
//# sourceMappingURL=RoleDevTagItem.js.map

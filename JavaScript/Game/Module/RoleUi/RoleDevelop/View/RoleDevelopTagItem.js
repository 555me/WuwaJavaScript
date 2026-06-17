"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopTagItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RoleDevelopDefine_1 = require("../RoleDevelopDefine");
class RoleDevelopTagItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    RefreshByData(i) {
        if (3 === i) this.SetUiActive(!1);
        else {
            let e = "";
            if (2 === i) e = "RoleProject_Popular";
            else if (0 === i) e = "RoleProject_Prospect";
            else {
                if (1 !== i) return void this.SetUiActive(!1);
                e = "RoleProject_Review"
            }
            this.SetUiActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e), this.GetTexture(0)
                .SetColor(UE.Color.FromHex(RoleDevelopDefine_1.roleDevelopHotRoleTagColor[i]))
        }
    }
}
exports.RoleDevelopTagItem = RoleDevelopTagItem;
//# sourceMappingURL=RoleDevelopTagItem.js.map

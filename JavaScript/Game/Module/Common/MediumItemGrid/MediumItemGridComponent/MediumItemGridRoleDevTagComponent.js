"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridRoleDevTagComponent = void 0;
const UE = require("ue"),
    RoleDevelopDefine_1 = require("../../../RoleUi/RoleDevelop/RoleDevelopDefine"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridRoleDevTagComponent extends MediumItemGridComponent_1.MediumItemGridComponent {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    GetResourceId() {
        return "UiItem_RoleDevelopTag"
    }
    OnRefresh(o) {
        var e = void 0 !== o;
        if (this.SetActive(e), e) {
            let e = "";
            if (0 === o) e = "RoleProject_Prospect";
            else if (1 === o) e = "RoleProject_Review";
            else {
                if (2 !== o) return void this.SetActive(!1);
                e = "RoleProject_Popular"
            }
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e), this.GetTexture(0)
                .SetColor(UE.Color.FromHex(RoleDevelopDefine_1.roleDevelopHotRoleTagColor[o]))
        }
    }
    GetLayoutLevel() {
        return 1
    }
}
exports.MediumItemGridRoleDevTagComponent = MediumItemGridRoleDevTagComponent;
//# sourceMappingURL=MediumItemGridRoleDevTagComponent.js.map

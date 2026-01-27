"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridRoleDevTagComponent = void 0;
const UE = require("ue"),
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
    OnRefresh(e) {
        var t = void 0 !== e;
        this.SetActive(t), t && (0 === e ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "RoleProject_Prospect") : 1 === e ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "RoleProject_Review") : 2 === e ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "RoleProject_Popular") : 3 === e && this.SetActive(!1))
    }
    GetLayoutLevel() {
        return 1
    }
}
exports.MediumItemGridRoleDevTagComponent = MediumItemGridRoleDevTagComponent;
//# sourceMappingURL=MediumItemGridRoleDevTagComponent.js.map
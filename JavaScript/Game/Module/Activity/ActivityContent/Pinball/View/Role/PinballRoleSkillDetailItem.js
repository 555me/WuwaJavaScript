"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballRoleSkillDetailItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class PinballRoleSkillDetailItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this
            .GetText(1), i.Desc, ...i.ValueList)
    }
}
exports.PinballRoleSkillDetailItem = PinballRoleSkillDetailItem;
//# sourceMappingURL=PinballRoleSkillDetailItem.js.map

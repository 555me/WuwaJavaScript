"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridRoleSkillBranchComponent = void 0;
const UE = require("ue"),
    MediumItemGridComponent_1 = require("./MediumItemGridComponent"),
    angles = [0, 180];
class MediumItemGridRoleSkillBranchComponent extends MediumItemGridComponent_1.MediumItemGridComponent {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    GetResourceId() {
        return "UiItem_ItemRoleTag"
    }
    OnRefresh(e) {
        this.SetActive(!0);
        var t = this.GetItem(0),
            e = angles[e] ?? 0,
            e = UE.Rotator.MakeFromEuler(new UE.Vector(0, e, 0));
        t.SetUIRelativeRotation(e)
    }
}
exports.MediumItemGridRoleSkillBranchComponent = MediumItemGridRoleSkillBranchComponent;
//# sourceMappingURL=MediumItemGridRoleSkillBranchComponent.js.map

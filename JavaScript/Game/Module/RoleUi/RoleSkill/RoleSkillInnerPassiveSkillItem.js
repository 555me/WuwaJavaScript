"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSkillInnerPassiveSkillItem = void 0;
const UE = require("ue"),
    RoleSkillTreeSkillItemBase_1 = require("./RoleSkillTreeSkillItemBase");
class RoleSkillInnerPassiveSkillItem extends RoleSkillTreeSkillItemBase_1.RoleSkillTreeSkillItemBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UISprite],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UITexture]
        ]
    }
    GetSkillIconItem() {
        return this.GetItem(0)
    }
    GetLevelText() {
        return this.GetText(1)
    }
    GetNameText() {
        return this.GetText(2)
    }
    GetStrongArrowUpItem() {
        return this.GetItem(3)
    }
    GetType() {
        return 1
    }
    GetLeftBranchItem() {
        return this.GetItem(4)
    }
    GetLeftBranchIcon() {
        return this.GetSprite(5)
    }
    GetRightBranchItem() {
        return this.GetItem(6)
    }
    GetRightBranchIcon() {
        return this.GetSprite(7)
    }
    GetShowTagItem() {
        return this.GetItem(8)
    }
    GetShowTagTex() {
        return this.GetTexture(9)
    }
}
exports.RoleSkillInnerPassiveSkillItem = RoleSkillInnerPassiveSkillItem;
//# sourceMappingURL=RoleSkillInnerPassiveSkillItem.js.map

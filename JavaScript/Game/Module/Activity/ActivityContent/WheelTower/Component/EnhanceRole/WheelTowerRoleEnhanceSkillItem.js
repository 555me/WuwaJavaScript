"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRoleEnhanceSkillItem = exports.WheelTowerRoleEnhanceSkillData = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerRoleEnhanceSkillData {
    constructor() {
        this.SkillName = "", this.SkillIcon = "", this.SkillDesc = ""
    }
}
exports.WheelTowerRoleEnhanceSkillData = WheelTowerRoleEnhanceSkillData;
class WheelTowerRoleEnhanceSkillItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UISprite]
        ]
    }
    OnStart() {
        this.GetItem(5)
            ?.SetUIActive(!1)
    }
    Refresh(e, t, i) {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.SkillName), this.SetSpriteByPath(e.SkillIcon,
                this.GetSprite(6), !1), this.GetText(4)
            ?.SetText(e.SkillDesc)
    }
}
exports.WheelTowerRoleEnhanceSkillItem = WheelTowerRoleEnhanceSkillItem;
//# sourceMappingURL=WheelTowerRoleEnhanceSkillItem.js.map

"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymThirdBossItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LordGymDefine_1 = require("../LordGymDefine"),
    LordGymLordEntranceItem_1 = require("./LordGymLordEntranceItem");
class LordGymThirdBossItem extends LordGymLordEntranceItem_1.LordGymLordEntranceItem {
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos.push([4, UE.UIItem]), this
            .ComponentRegisterInfos.push([5, UE.UIItem]), this.ComponentRegisterInfos.push([6, UE.UIItem]), this
            .ComponentRegisterInfos.push([7, UE.UISprite])
    }
    Refresh(e, r, t) {
        var s;
        0 === e ? (this.GetItem(6)
            ?.SetUIActive(!0), this.GetItem(5)
            ?.SetUIActive(!1), this.GetExtendToggle(3)
            ?.SetToggleStateForce(2)) : (this.GetItem(6)
            ?.SetUIActive(!1), this.GetItem(5)
            ?.SetUIActive(!0), s = ModelManager_1.ModelManager.LordGymModel.GetLordGymEntranceWithNewTag(),
            this.GetItem(4)
            ?.SetUIActive(s.includes(e)), this.SetSpriteByPath(StringUtils_1.StringUtils.Format(
                    LordGymDefine_1.LORD_GYM_THIRD_BOSS_ICON_PATH, e.toString(), e.toString()), this
                .GetSprite(7), !0), super.Refresh(e, r, t))
    }
}
exports.LordGymThirdBossItem = LordGymThirdBossItem;
//# sourceMappingURL=LordGymThirdBossItem.js.map

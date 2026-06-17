"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseCampMarkView = void 0;
const UE = require("ue"),
    TrapDefenseDefine_1 = require("../../../../TrapDefense/TrapDefenseDefine"),
    TrapDefenseMarkView_1 = require("./TrapDefenseMarkView");
class TrapDefenseCampMarkView extends TrapDefenseMarkView_1.TrapDefenseMarkView {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    OnBeforeShow() {
        const e = this.GetSprite(0);
        this.SetSpriteByPath(TrapDefenseDefine_1.CAMP_ICON_PATH, e, !0, void 0, () => {
            e.SetUIActive(!0)
        })
    }
}
exports.TrapDefenseCampMarkView = TrapDefenseCampMarkView;
//# sourceMappingURL=TrapDefenseCampMarkView.js.map

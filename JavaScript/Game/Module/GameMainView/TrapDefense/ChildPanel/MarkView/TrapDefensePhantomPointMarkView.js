"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefensePhantomPointMarkView = void 0;
const UE = require("ue"),
    TrapDefenseDefine_1 = require("../../../../TrapDefense/TrapDefenseDefine"),
    TrapDefenseMarkView_1 = require("./TrapDefenseMarkView");
class TrapDefensePhantomPointMarkView extends TrapDefenseMarkView_1.TrapDefenseMarkView {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite]
        ]
    }
    OnBeforeShow() {
        this.Kbe()
    }
    Kbe() {
        const e = this.GetSprite(0);
        this.GetMarkData()
            .IsActivated() ? this.SetSpriteByPath(TrapDefenseDefine_1.PHANTOM_POINT_ACTIVATED_ICON_PATH, e, !0,
                void 0, () => {
                    e.SetUIActive(!0)
                }) : this.SetSpriteByPath(TrapDefenseDefine_1.PHANTOM_POINT_ICON_PATH, e, !0, void 0, () => {
                e.SetUIActive(!0)
            })
    }
    OnTowerDefenseStepUpdate(e) {
        1 === e && this.Kbe()
    }
}
exports.TrapDefensePhantomPointMarkView = TrapDefensePhantomPointMarkView;
//# sourceMappingURL=TrapDefensePhantomPointMarkView.js.map

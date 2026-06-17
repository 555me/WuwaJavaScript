"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HeadIconEnergyBarXigelika = void 0;
const UE = require("ue"),
    HeadIconEnergyBarBase_1 = require("./HeadIconEnergyBarBase");
class HeadIconEnergyBarXigelika extends HeadIconEnergyBarBase_1.HeadIconEnergyBarBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UISprite]
        ]
    }
    OnStart() {
        super.OnStart(), this.GetSprite(1)
            .SetUIActive(!0), this.Gdl(!0)
    }
    OnBarPercentChanged() {
        this.Gdl()
    }
    Gdl(e = 0) {
        var r = this.PercentMachine.GetCurPercent(),
            s = r <= .5,
            r = s ? 2 * r : 2 * (r - .5);
        this.GetSprite(2)
            .SetUIActive(!s), (s ? this.GetSprite(1) : (this.GetSprite(1)
                .SetFillAmount(1), this.GetSprite(2)))
            .SetFillAmount(r)
    }
}
exports.HeadIconEnergyBarXigelika = HeadIconEnergyBarXigelika;
//# sourceMappingURL=HeadIconEnergyBarXigelika.js.map

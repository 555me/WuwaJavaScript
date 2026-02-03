"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalBarGameplayItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RegionalTerminalBarGameplayItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.l4e = void 0, this.eBl = 0, this.nqe = () => {
            this.Pe.BarFunction()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    Refresh(t, e, i) {
        this.Pe = t;
        var r = ConfigManager_1.ConfigManager.RegionalTerminalConfig.GetAreaTerminalByGameplayId(this.Pe.Id),
            s = this.GetTexture(1);
        s.SetChangeColor(t.GetLockState(), s.changeColor), this.SetTextureShowUntilLoaded(r.Icon, s), this.K8e(), this.e_f()
    }
    OnBeforeDestroy() {
        this.Ovt()
    }
    e_f() {
        this.GetItem(3)?.SetUIActive(ModelManager_1.ModelManager.RegionalTerminalModel.IsGameplayPin(this.Pe.Id)), this.GetItem(2)?.SetUIActive(this.Pe.GetLockState())
    }
    K8e() {
        this.Ovt(), this.l4e = this.Pe.GetRedDotName(), this.eBl = this.Pe.GetRedDotId();
        var t = this.GetItem(4);
        this.l4e ? RedDotController_1.RedDotController.BindRedDot(this.l4e, t, void 0, this.eBl) : t.SetUIActive(this.Pe.GetRedDotState())
    }
    Ovt() {
        var t;
        this.l4e && (t = this.GetItem(4), RedDotController_1.RedDotController.UnBindGivenUi(this.l4e, t, this.eBl), this.eBl = 0, this.l4e = void 0)
    }
}
exports.RegionalTerminalBarGameplayItem = RegionalTerminalBarGameplayItem;
//# sourceMappingURL=RegionalTerminalBarGameplayItem.js.map
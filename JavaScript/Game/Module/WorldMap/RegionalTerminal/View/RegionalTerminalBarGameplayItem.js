"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalBarGameplayItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RegionalTerminalBarGameplayItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.l4e = void 0, this.eBl = 0, this.nqe = () => {
            var e;
            this.Pe.BarFunction(), this.Pe.GetLockState() || ((e = new LogReportDefine_1
                    .AreaTerminalOpenActivityLogEvent)
                .i_id = this.Pe.Id, e.i_type = 1, ControllerHolder_1.ControllerHolder
                .LogReportController.LogReport(e))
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
    Refresh(e, t, r) {
        this.Pe = e;
        var i = ConfigManager_1.ConfigManager.RegionalTerminalConfig.GetAreaTerminalByGameplayId(this.Pe.Id),
            o = this.GetTexture(1);
        o.SetChangeColor(e.GetLockState(), o.changeColor), this.SetTextureShowUntilLoaded(i.Icon, o), this
        .K8e(), this.f_f()
    }
    OnBeforeDestroy() {
        this.Ovt()
    }
    f_f() {
        this.GetItem(3)
            ?.SetUIActive(ModelManager_1.ModelManager.RegionalTerminalModel.IsGameplayPin(this.Pe.Id)), this
            .GetItem(2)
            ?.SetUIActive(this.Pe.GetLockState())
    }
    K8e() {
        this.Ovt(), this.l4e = this.Pe.GetRedDotName(), this.eBl = this.Pe.GetRedDotId();
        var e = this.GetItem(4);
        this.l4e ? RedDotController_1.RedDotController.BindRedDot(this.l4e, e, void 0, this.eBl) : e
            .SetUIActive(this.Pe.GetRedDotState())
    }
    Ovt() {
        var e;
        this.l4e && (e = this.GetItem(4), RedDotController_1.RedDotController.UnBindGivenUi(this.l4e, e, this
            .eBl), this.eBl = 0, this.l4e = void 0)
    }
}
exports.RegionalTerminalBarGameplayItem = RegionalTerminalBarGameplayItem;
//# sourceMappingURL=RegionalTerminalBarGameplayItem.js.map

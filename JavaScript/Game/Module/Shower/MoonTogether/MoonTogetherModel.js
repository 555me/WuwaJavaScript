"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoonTogetherModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LINKAGE_ROLE_REGION = 1006;
class MoonTogetherModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.IsInMoonTogether = !1, this._Lp = 0, this.slo = 0, this.HandleEntityId = 0
    }
    InviteRole(e) {
        this.slo = e
    }
    ExitAndClear() {
        this.IsInMoonTogether = !1, UiManager_1.UiManager.IsViewOpen("MoonTogetherMainView") && UiManager_1
            .UiManager.CloseView("MoonTogetherMainView"), UiManager_1.UiManager.IsViewOpen(
                "MoonTogetherInviteView") && UiManager_1.UiManager.CloseView("MoonTogetherInviteView")
    }
    SendAndSave() {
        this.IsInMoonTogether = !0, this._Lp !== this.slo && (this._Lp && EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnRemoveRideSharingPassenger, this._Lp, 1), this.slo &&
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnChangeRideSharingPassenger, this.slo,
                1), this._Lp = this.slo)
    }
    get CurInviteRoleId() {
        return this._Lp
    }
    IsLinkageRole(e) {
        return (ConfigManager_1.ConfigManager.MoonTogetherConfig?.GetVehicleRidingRolesById(e))
            ?.RegionId === LINKAGE_ROLE_REGION
    }
    IsLinkageRegion(e) {
        return e === LINKAGE_ROLE_REGION
    }
    ClearCurInviteRole() {
        this._Lp = 0, this.slo = 0
    }
}
exports.MoonTogetherModel = MoonTogetherModel;
//# sourceMappingURL=MoonTogetherModel.js.map

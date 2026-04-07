"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversarySubActivityDataBase = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class AnniversarySubActivityDataBase {
    constructor(e) {
        this.Id = 0, this.ActivityId = 0, this.Id = e;
        e = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetAnniversaryEntranceById(e);
        e && (this.ActivityId = e.ActivityId)
    }
    GetSubId() {
        return this.Id
    }
    GetActivityId() {
        return this.ActivityId
    }
    GetActivityData() {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId)
    }
    GetCurrentState() {
        var e = this.GetActivityData();
        return e ? e.IsUnLock() ? 1 : e.FinishShowState ? 2 : 0 : 0
    }
    FirstClickOpenView() {
        ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(this.ActivityId)
    }
}
exports.AnniversarySubActivityDataBase = AnniversarySubActivityDataBase;
//# sourceMappingURL=AnniversarySubActivityDataBase.js.map
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityKurotatoController = void 0;
const ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityKurotatoData_1 = require("./ActivityKurotatoData"),
    ActivitySubViewKurotato_1 = require("./ActivitySubViewKurotato");
class ActivityKurotatoController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.Data = void 0
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnCreateActivityData(t) {
        return this.Data = new ActivityKurotatoData_1.ActivityKurotatoData, this.Data
    }
    OnOpenView(t) {}
    OnGetActivityResource(t) {
        return ""
    }
    async OnOpenSubView(t) {
        return Promise.resolve(!1)
    }
    OnCreateSubPageComponent(t) {
        return new ActivitySubViewKurotato_1.ActivitySubViewKurotato
    }
}
exports.ActivityKurotatoController = ActivityKurotatoController;
//# sourceMappingURL=ActivityKurotatoController.js.map
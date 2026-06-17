"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeekCardModel = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ActivityManager_1 = require("../../Activity/ActivityManager"),
    WeekCardData_1 = require("./WeekCardData"),
    WeekCardViewModel_1 = require("./WeekCardViewModel");
class WeekCardModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.R60 = new Map, this.L60 = new Map
    }
    SetWeekCardInfos(e) {
        for (const t of e) this.R60.set(t.ukf, new WeekCardData_1.WeekCardData(t));
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[周卡] WeekCardModel 数据更新完成", ["当前持有卡片数", this
            .R60.size
        ], ["WeekCardIds", Array.from(this.R60.keys())
            .join(",")
        ]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ReceiveWeekCardDataEvent)
    }
    GetById(e) {
        return this.R60.get(e)
    }
    GetAll() {
        return this.R60
    }
    AnyOpen() {
        for (const e of this.R60.values())
            if (e.GetWeekCardIsOpen()) return !0;
        return !1
    }
    Classify(e) {
        return (ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks
                    .Proto_NewPlayerSupportActivityV2)
                ?.ActivityData?.GetConfiguredWeekCardIds() ?? [])
            .includes(e) ? 1 : 0
    }
    GetDefaultByKind(e) {
        for (const t of this.R60.values())
            if (this.Classify(t.WeekCardId) === e) return t
    }
    GetViewModel(e) {
        let t = this.L60.get(e);
        return t || (t = new WeekCardViewModel_1.WeekCardViewModel(e), this.L60.set(e, t)), t
    }
}
exports.WeekCardModel = WeekCardModel;
//# sourceMappingURL=WeekCardModel.js.map

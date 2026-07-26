"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeekCardModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
WeekCardData_1 = require("./WeekCardData");
WeekCardViewModel_1 = require("./WeekCardViewModel");
class WeekCardModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.h80 = new Map;
        this.l80 = new Map
    }
    SetWeekCardInfos(e)
    {
        for (const r of e) this.h80.set(r.ukf, new WeekCardData_1.WeekCardData(r));
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[周卡] WeekCardModel 数据更新完成", ["当前持有卡片数";
this.h80.size], ["WeekCardIds", Array.from(this.h80.keys()).join(",")]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ReceiveWeekCardDataEvent)
    }
    GetById(e)
    {
        return this.h80.get(e)
    }
    GetAll()
    {
        return this.h80
    }
    AnyOpen()
    {
        for (const e of this.h80.values())
            if (e.GetWeekCardIsOpen()) return !0;
        return !1
    }
    Classify(e)
    {
        return 2 === ConfigManager_1.ConfigManager.WeekCardConfig.GetConfig(e)?.ShowType ? 1 : 0
    }
    GetDefaultByKind(e)
    {
        for (const r of this.h80.values())
            if (this.Classify(r.WeekCardId) === e) return r
    }
    GetViewModel(e)
    {
        let r = this.l80.get(e);
        return r || (r = new WeekCardViewModel_1.WeekCardViewModel(e); this.l80.set(e, r)), r
    }
}
exports.WeekCardModel = WeekCardModel;
//# sourceMappingURL=WeekCardModel.js.map

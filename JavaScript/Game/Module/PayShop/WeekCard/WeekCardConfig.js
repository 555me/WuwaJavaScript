"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeekCardConfig = void 0;
const WeekCardAll_1 = require("../../../../Core/Define/ConfigQuery/WeekCardAll");
WeekCardById_1 = require("../../../../Core/Define/ConfigQuery/WeekCardById");
WeekCardByPayGiftId_1 = require("../../../../Core/Define/ConfigQuery/WeekCardByPayGiftId");
WeekCardContentById_1 = require("../../../../Core/Define/ConfigQuery/WeekCardContentById");
ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class WeekCardConfig extends ConfigBase_1.ConfigBase
{
    GetConfig(e)
    {
        e = WeekCardById_1.configWeekCardById.GetConfig(e);
        if (e) return e
    }
    GetWeekConfigByPayGiftId(e)
    {
        e = WeekCardByPayGiftId_1.configWeekCardByPayGiftId.GetConfig(e);
        if (void 0 !== e) return e
    }
    GetContentConfig(e)
    {
        return WeekCardContentById_1.configWeekCardContentById.GetConfig(e)
    }
    GetConfigListByKind(e)
    {
        const r = 1 === e ? 2 : 1;
        return (WeekCardAll_1.configWeekCardAll.GetConfigList() ?? []).filter(e => e.ShowType === r)
    }
}
exports.WeekCardConfig = WeekCardConfig;
//# sourceMappingURL=WeekCardConfig.js.map

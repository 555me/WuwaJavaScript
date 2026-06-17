"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CollectItemConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CompositeRewardDisplayAll_1 = require("../../../Core/Define/ConfigQuery/CompositeRewardDisplayAll"),
    DarkCoastDeliveryById_1 = require("../../../Core/Define/ConfigQuery/DarkCoastDeliveryById"),
    DragonPoolAll_1 = require("../../../Core/Define/ConfigQuery/DragonPoolAll"),
    DragonPoolByCoreId_1 = require("../../../Core/Define/ConfigQuery/DragonPoolByCoreId"),
    DragonPoolById_1 = require("../../../Core/Define/ConfigQuery/DragonPoolById"),
    MingSuPlotById_1 = require("../../../Core/Define/ConfigQuery/MingSuPlotById"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class CollectItemConfig extends ConfigBase_1.ConfigBase {
    GetAllDragonPoolConfigList() {
        return DragonPoolAll_1.configDragonPoolAll.GetConfigList()
    }
    GetDragonPoolConfigById(o) {
        return DragonPoolById_1.configDragonPoolById.GetConfig(o)
    }
    GetDragonPoolConfigByCoreId(o) {
        return DragonPoolByCoreId_1.configDragonPoolByCoreId.GetConfig(o)
    }
    GetMingSuPlotConfigById(o) {
        return MingSuPlotById_1.configMingSuPlotById.GetConfig(o)
    }
    GetDarkCoastDeliveryById(o) {
        var e = DarkCoastDeliveryById_1.configDarkCoastDeliveryById.GetConfig(o);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("MingSuTi", 58, "DarkCoastDelivery表无当前id", ["id", o
        .toString()])
    }
    GetIsDragonPoolCompositeRewardIdList() {
        var o = CompositeRewardDisplayAll_1.configCompositeRewardDisplayAll.GetConfigList();
        if (void 0 !== o) {
            var e = [];
            for (const r of o) r.IsDragonPool && e.push(r.Id);
            return e
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("MingSuTi", 58, "CompositeRewardDisplay表无配置")
    }
}
exports.CollectItemConfig = CollectItemConfig;
//# sourceMappingURL=CollectItemConfig.js.map

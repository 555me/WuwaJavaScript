"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    BossPilingBuffById_1 = require("../../../Core/Define/ConfigQuery/BossPilingBuffById"),
    BossPilingLevelsById_1 = require("../../../Core/Define/ConfigQuery/BossPilingLevelsById"),
    BossPilingTaskById_1 = require("../../../Core/Define/ConfigQuery/BossPilingTaskById"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class BossPilingConfig extends ConfigBase_1.ConfigBase {
    constructor() {
        super(...arguments), this.RateConfig = void 0
    }
    GetLevelInfo(s) {
        var e = BossPilingLevelsById_1.configBossPilingLevelsById.GetConfig(s);
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("BossPiling", 77, "BossPilingLevels数据无效", ["Id",
            s]), e
    }
    GetBuffInfo(s) {
        var e = BossPilingBuffById_1.configBossPilingBuffById.GetConfig(s);
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("BossPiling", 77, "BossPilingBuff数据无效", ["Id",
            s]), e
    }
    GetTaskInfo(s) {
        var e = BossPilingTaskById_1.configBossPilingTaskById.GetConfig(s);
        return e || Log_1.Log.CheckError() && Log_1.Log.Error("BossPiling", 77, "BossPilingTask数据无效", ["Id",
            s]), e
    }
    GetTipsPlayRate() {
        var s, e;
        return this.RateConfig || (s = (CommonParamById_1.configCommonParamById.GetIntConfig(
                "BossPilingBuffTipsNormalPlayRate") ?? 1e3) / 1e3, e = (CommonParamById_1
                .configCommonParamById.GetIntConfig("BossPilingBuffTipsFastPlayRate") ?? 2e3) / 1e3, this
            .RateConfig = [s, e]), this.RateConfig
    }
}
exports.BossPilingConfig = BossPilingConfig;
//# sourceMappingURL=BossPilingConfig.js.map

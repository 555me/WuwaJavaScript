"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRiskHarvestDifficultyById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RiskHarvestDifficulty_1 = require("../Config/RiskHarvestDifficulty"),
    DB = "db_riskharvest.db",
    FILE = "g.割草冒险活动.xlsx",
    TABLE = "RiskHarvestDifficulty",
    COMMAND = "select BinData from `RiskHarvestDifficulty` where Id=?",
    KEY_PREFIX = "RiskHarvestDifficultyById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRiskHarvestDifficultyById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRiskHarvestDifficultyById.GetConfig"),
    CONFIG_STAT_PREFIX = "configRiskHarvestDifficultyById.GetConfig(";
exports.configRiskHarvestDifficultyById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (i, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (o) {
                var e = KEY_PREFIX + `#${i})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (f) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", i])) {
                e = void 0;
                if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", i]), n) {
                    const f = RiskHarvestDifficulty_1.RiskHarvestDifficulty.getRootAsRiskHarvestDifficulty(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return o && (n = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RiskHarvestDifficultyById.js.map

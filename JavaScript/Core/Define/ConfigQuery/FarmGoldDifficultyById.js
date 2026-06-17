"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFarmGoldDifficultyById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FarmGoldDifficulty_1 = require("../Config/FarmGoldDifficulty"),
    DB = "db_farmgold.db",
    FILE = "b.爆金币活动.xlsx",
    TABLE = "FarmGoldDifficulty",
    COMMAND = "select BinData from `FarmGoldDifficulty` where Id=?",
    KEY_PREFIX = "FarmGoldDifficultyById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFarmGoldDifficultyById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFarmGoldDifficultyById.GetConfig"),
    CONFIG_STAT_PREFIX = "configFarmGoldDifficultyById.GetConfig(";
exports.configFarmGoldDifficultyById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (i) {
                var f = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(f);
                if (e) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                f = void 0;
                if ([t, f] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), t) {
                    const e = FarmGoldDifficulty_1.FarmGoldDifficulty.getRootAsFarmGoldDifficulty(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(f.buffer)));
                    return i && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FarmGoldDifficultyById.js.map

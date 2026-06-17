"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFlagChallengeMonLevelById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FlagChallengeMonLevel_1 = require("../Config/FlagChallengeMonLevel"),
    DB = "db_flagchallenge.db",
    FILE = "c.插旗活动局内.xlsx",
    TABLE = "FlagChallengeMonLevel",
    COMMAND = "select BinData from `FlagChallengeMonLevel` where Id=?",
    KEY_PREFIX = "FlagChallengeMonLevelById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeMonLevelById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeMonLevelById.GetConfig"),
    CONFIG_STAT_PREFIX = "configFlagChallengeMonLevelById.GetConfig(";
exports.configFlagChallengeMonLevelById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            l = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (l) {
            if (n) {
                var g = KEY_PREFIX + `#${e})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(g);
                if (i) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), i
            }
            if (l = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", e])) {
                g = void 0;
                if ([l, g] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", e]), l) {
                    const i = FlagChallengeMonLevel_1.FlagChallengeMonLevel.getRootAsFlagChallengeMonLevel(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(g.buffer)));
                    return n && (l = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(l, i)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FlagChallengeMonLevelById.js.map

"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFlagChallengeLevelById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FlagChallengeLevel_1 = require("../Config/FlagChallengeLevel"),
    DB = "db_flagchallenge.db",
    FILE = "c.插旗活动局外.xlsx",
    TABLE = "FlagChallengeLevel",
    COMMAND = "select BinData from `FlagChallengeLevel` where Id=?",
    KEY_PREFIX = "FlagChallengeLevelById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeLevelById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeLevelById.GetConfig"),
    CONFIG_STAT_PREFIX = "configFlagChallengeLevelById.GetConfig(";
exports.configFlagChallengeLevelById = {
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
                    const i = FlagChallengeLevel_1.FlagChallengeLevel.getRootAsFlagChallengeLevel(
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
//# sourceMappingURL=FlagChallengeLevelById.js.map

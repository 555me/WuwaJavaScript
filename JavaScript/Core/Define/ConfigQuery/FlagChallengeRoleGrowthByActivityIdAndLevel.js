"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFlagChallengeRoleGrowthByActivityIdAndLevel = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FlagChallengeRoleGrowth_1 = require("../Config/FlagChallengeRoleGrowth"),
    DB = "db_flagchallenge.db",
    FILE = "c.插旗活动局内.xlsx",
    TABLE = "FlagChallengeRoleGrowth",
    COMMAND = "select BinData from `FlagChallengeRoleGrowth` where ActivityId=? AND Level=?",
    KEY_PREFIX = "FlagChallengeRoleGrowthByActivityIdAndLevel",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeRoleGrowthByActivityIdAndLevel.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeRoleGrowthByActivityIdAndLevel.GetConfig"),
    CONFIG_STAT_PREFIX = "configFlagChallengeRoleGrowthByActivityIdAndLevel.GetConfig(";
exports.configFlagChallengeRoleGrowthByActivityIdAndLevel = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${e})`),
            i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (n) {
                var l = KEY_PREFIX + `#${o}#${e})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(l);
                if (g) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, e, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["ActivityId", o], ["Level", e])) {
                l = void 0;
                if ([i, l] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", o], [
                        "Level", e
                    ]), i) {
                    const g = FlagChallengeRoleGrowth_1.FlagChallengeRoleGrowth
                        .getRootAsFlagChallengeRoleGrowth(new byte_buffer_1.ByteBuffer(new Uint8Array(l
                            .buffer)));
                    return n && (i = KEY_PREFIX + `#${o}#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, g)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FlagChallengeRoleGrowthByActivityIdAndLevel.js.map

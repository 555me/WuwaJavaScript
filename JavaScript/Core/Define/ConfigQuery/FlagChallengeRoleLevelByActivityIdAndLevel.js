"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFlagChallengeRoleLevelByActivityIdAndLevel = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FlagChallengeRoleLevel_1 = require("../Config/FlagChallengeRoleLevel"),
    DB = "db_flagchallenge.db",
    FILE = "c.插旗活动局内.xlsx",
    TABLE = "FlagChallengeRoleLevel",
    COMMAND = "select BinData from `FlagChallengeRoleLevel` where ActivityId=? AND Level=?",
    KEY_PREFIX = "FlagChallengeRoleLevelByActivityIdAndLevel",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeRoleLevelByActivityIdAndLevel.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeRoleLevelByActivityIdAndLevel.GetConfig"),
    CONFIG_STAT_PREFIX = "configFlagChallengeRoleLevelByActivityIdAndLevel.GetConfig(";
exports.configFlagChallengeRoleLevelByActivityIdAndLevel = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var l = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e}#${o})`),
            i = (l?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (n) {
                var t = KEY_PREFIX + `#${e}#${o})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (g) return l?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["ActivityId", e], ["Level", o])) {
                t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", e], [
                        "Level", o
                    ]), i) {
                    const g = FlagChallengeRoleLevel_1.FlagChallengeRoleLevel.getRootAsFlagChallengeRoleLevel(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return n && (i = KEY_PREFIX + `#${e}#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, g)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), l?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        l?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FlagChallengeRoleLevelByActivityIdAndLevel.js.map

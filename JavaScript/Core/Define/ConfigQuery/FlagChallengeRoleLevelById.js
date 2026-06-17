"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFlagChallengeRoleLevelById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FlagChallengeRoleLevel_1 = require("../Config/FlagChallengeRoleLevel"),
    DB = "db_flagchallenge.db",
    FILE = "c.插旗活动局内.xlsx",
    TABLE = "FlagChallengeRoleLevel",
    COMMAND = "select BinData from `FlagChallengeRoleLevel` where Id=?",
    KEY_PREFIX = "FlagChallengeRoleLevelById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeRoleLevelById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeRoleLevelById.GetConfig"),
    CONFIG_STAT_PREFIX = "configFlagChallengeRoleLevelById.GetConfig(";
exports.configFlagChallengeRoleLevelById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            l = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (l) {
            if (o) {
                var g = KEY_PREFIX + `#${e})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(g);
                if (i) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), i
            }
            if (l = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", e])) {
                g = void 0;
                if ([l, g] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", e]), l) {
                    const i = FlagChallengeRoleLevel_1.FlagChallengeRoleLevel.getRootAsFlagChallengeRoleLevel(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(g.buffer)));
                    return o && (l = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(l, i)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FlagChallengeRoleLevelById.js.map

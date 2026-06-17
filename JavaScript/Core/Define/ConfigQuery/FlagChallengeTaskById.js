"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFlagChallengeTaskById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FlagChallengeTask_1 = require("../Config/FlagChallengeTask"),
    DB = "db_flagchallenge.db",
    FILE = "c.插旗活动局外.xlsx",
    TABLE = "FlagChallengeTask",
    COMMAND = "select BinData from `FlagChallengeTask` where Id=?",
    KEY_PREFIX = "FlagChallengeTaskById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeTaskById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFlagChallengeTaskById.GetConfig"),
    CONFIG_STAT_PREFIX = "configFlagChallengeTaskById.GetConfig(";
exports.configFlagChallengeTaskById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            a = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a) {
            if (o) {
                var g = KEY_PREFIX + `#${n})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(g);
                if (i) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), i
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                g = void 0;
                if ([a, g] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), a) {
                    const i = FlagChallengeTask_1.FlagChallengeTask.getRootAsFlagChallengeTask(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(g.buffer)));
                    return o && (a = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, i)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FlagChallengeTaskById.js.map

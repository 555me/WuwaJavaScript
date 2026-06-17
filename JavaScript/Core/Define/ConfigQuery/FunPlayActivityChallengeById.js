"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFunPlayActivityChallengeById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FunPlayActivityChallenge_1 = require("../Config/FunPlayActivityChallenge"),
    DB = "db_activityfunplay.db",
    FILE = "q.趣味玩法活动.xlsx",
    TABLE = "FunPlayActivityChallenge",
    COMMAND = "select BinData from `FunPlayActivityChallenge` where Id=?",
    KEY_PREFIX = "FunPlayActivityChallengeById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFunPlayActivityChallengeById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFunPlayActivityChallengeById.GetConfig"),
    CONFIG_STAT_PREFIX = "configFunPlayActivityChallengeById.GetConfig(";
exports.configFunPlayActivityChallengeById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            o = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o) {
            if (i) {
                var e = KEY_PREFIX + `#${n})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (a) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                e = void 0;
                if ([o, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), o) {
                    const a = FunPlayActivityChallenge_1.FunPlayActivityChallenge
                        .getRootAsFunPlayActivityChallenge(new byte_buffer_1.ByteBuffer(new Uint8Array(e
                            .buffer)));
                    return i && (o = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(o, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FunPlayActivityChallengeById.js.map

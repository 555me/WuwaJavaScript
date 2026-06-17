"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configEdgeRunnerScoreRewardById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    EdgeRunnerScoreReward_1 = require("../Config/EdgeRunnerScoreReward"),
    DB = "db_edgerunner.db",
    FILE = "b.边缘行者联动.xlsx",
    TABLE = "EdgeRunnerScoreReward",
    COMMAND = "select BinData from `EdgeRunnerScoreReward` where Id=?",
    KEY_PREFIX = "EdgeRunnerScoreRewardById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configEdgeRunnerScoreRewardById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configEdgeRunnerScoreRewardById.GetConfig"),
    CONFIG_STAT_PREFIX = "configEdgeRunnerScoreRewardById.GetConfig(";
exports.configEdgeRunnerScoreRewardById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            r = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (r) {
            if (n) {
                var i = KEY_PREFIX + `#${e})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (t) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (r = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", e])) {
                i = void 0;
                if ([r, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", e]), r) {
                    const t = EdgeRunnerScoreReward_1.EdgeRunnerScoreReward.getRootAsEdgeRunnerScoreReward(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return n && (r = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=EdgeRunnerScoreRewardById.js.map

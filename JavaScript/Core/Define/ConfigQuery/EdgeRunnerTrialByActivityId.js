"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configEdgeRunnerTrialByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    EdgeRunnerTrial_1 = require("../Config/EdgeRunnerTrial"),
    DB = "db_edgerunner.db",
    FILE = "b.边缘行者联动.xlsx",
    TABLE = "EdgeRunnerTrial",
    COMMAND = "select BinData from `EdgeRunnerTrial` where ActivityId=?",
    KEY_PREFIX = "EdgeRunnerTrialByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configEdgeRunnerTrialByActivityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configEdgeRunnerTrialByActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configEdgeRunnerTrialByActivityId.GetConfigList(";
exports.configEdgeRunnerTrialByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`),
            t = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (n) {
                var e = KEY_PREFIX + `#${i})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair)) {
                const g = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", i]))
                        break;
                    var r = void 0;
                    if ([t, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            i]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    r = EdgeRunnerTrial_1.EdgeRunnerTrial.getRootAsEdgeRunnerTrial(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(r.buffer)));
                    g.push(r)
                }
                return n && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, g, g.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=EdgeRunnerTrialByActivityId.js.map

"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRandomPlotTriggerByTriggerGroupId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RandomPlotTrigger_1 = require("../Config/RandomPlotTrigger"),
    DB = "db_randomplot.db",
    FILE = "x.系统随机剧情.xlsx",
    TABLE = "RandomPlotTrigger",
    COMMAND = "select BinData from `RandomPlotTrigger` where TriggerGroupId=?",
    KEY_PREFIX = "RandomPlotTriggerByTriggerGroupId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRandomPlotTriggerByTriggerGroupId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRandomPlotTriggerByTriggerGroupId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configRandomPlotTriggerByTriggerGroupId.GetConfigList(";
exports.configRandomPlotTriggerByTriggerGroupId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (i) {
                var r = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (e) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const e = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["TriggerGroupId", o]))
                        break;
                    var g = void 0;
                    if ([t, g] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "TriggerGroupId", o
                        ]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    g = RandomPlotTrigger_1.RandomPlotTrigger.getRootAsRandomPlotTrigger(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(g.buffer)));
                    e.push(g)
                }
                return i && (r = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, e, e.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RandomPlotTriggerByTriggerGroupId.js.map

"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPerformanceLimitByViewName = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PerformanceLimit_1 = require("../Config/PerformanceLimit"),
    DB = "db_uiextrabehavior.db",
    FILE = "u.Ui额外行为.xlsx",
    TABLE = "PerformanceLimit",
    COMMAND = "select BinData from `PerformanceLimit` where ViewName=?",
    KEY_PREFIX = "PerformanceLimitByViewName",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPerformanceLimitByViewName.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPerformanceLimitByViewName.GetConfig"),
    CONFIG_STAT_PREFIX = "configPerformanceLimitByViewName.GetConfig(";
exports.configPerformanceLimitByViewName = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            n = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (i) {
                var t = KEY_PREFIX + `#${o})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (m) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (n = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !1, ...logPair, ["ViewName", o])) {
                t = void 0;
                if ([n, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ViewName", o]),
                    n) {
                    const m = PerformanceLimit_1.PerformanceLimit.getRootAsPerformanceLimit(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(t.buffer)));
                    return i && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, m)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PerformanceLimitByViewName.js.map

"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configLifePointActivityByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    LifePointActivity_1 = require("../Config/LifePointActivity"),
    DB = "db_lifepoint.db",
    FILE = "y.溢彩画.xlsx",
    TABLE = "LifePointActivity",
    COMMAND = "select BinData from `LifePointActivity` where ActivityId=?",
    KEY_PREFIX = "LifePointActivityByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configLifePointActivityByActivityId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configLifePointActivityByActivityId.GetConfig"),
    CONFIG_STAT_PREFIX = "configLifePointActivityByActivityId.GetConfig(";
exports.configLifePointActivityByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (i, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`),
            n = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (t) {
                var e = KEY_PREFIX + `#${i})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (f) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ActivityId", i])) {
                e = void 0;
                if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", i]),
                    n) {
                    const f = LifePointActivity_1.LifePointActivity.getRootAsLifePointActivity(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return t && (n = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=LifePointActivityByActivityId.js.map

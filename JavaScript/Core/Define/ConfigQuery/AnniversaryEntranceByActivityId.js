"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configAnniversaryEntranceByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    AnniversaryEntrance_1 = require("../Config/AnniversaryEntrance"),
    DB = "db_anniversaryt.db",
    FILE = "z.周年庆主题活动.xlsx",
    TABLE = "AnniversaryEntrance",
    COMMAND = "select BinData from `AnniversaryEntrance` where ActivityId=?",
    KEY_PREFIX = "AnniversaryEntranceByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configAnniversaryEntranceByActivityId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configAnniversaryEntranceByActivityId.GetConfig"),
    CONFIG_STAT_PREFIX = "configAnniversaryEntranceByActivityId.GetConfig(";
exports.configAnniversaryEntranceByActivityId = {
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
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ActivityId", n])) {
                e = void 0;
                if ([o, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", n]),
                    o) {
                    const r = AnniversaryEntrance_1.AnniversaryEntrance.getRootAsAnniversaryEntrance(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return i && (o = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(o, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=AnniversaryEntranceByActivityId.js.map

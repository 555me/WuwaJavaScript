"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configWuWuLogisticsDescById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    WuWuLogisticsDesc_1 = require("../Config/WuWuLogisticsDesc"),
    DB = "db_wuwutask.db",
    FILE = "w.呜呜签到.xlsx",
    TABLE = "WuWuLogisticsDesc",
    COMMAND = "select BinData from `WuWuLogisticsDesc` where Id=?",
    KEY_PREFIX = "WuWuLogisticsDescById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWuWuLogisticsDescById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configWuWuLogisticsDescById.GetConfig"),
    CONFIG_STAT_PREFIX = "configWuWuLogisticsDescById.GetConfig(";
exports.configWuWuLogisticsDescById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (i) {
                var e = KEY_PREFIX + `#${o})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                e = void 0;
                if ([t, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), t) {
                    const g = WuWuLogisticsDesc_1.WuWuLogisticsDesc.getRootAsWuWuLogisticsDesc(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return i && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, g)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WuWuLogisticsDescById.js.map

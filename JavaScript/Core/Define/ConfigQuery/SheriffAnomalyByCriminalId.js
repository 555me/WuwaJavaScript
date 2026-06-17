"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSheriffAnomalyByCriminalId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SheriffAnomaly_1 = require("../Config/SheriffAnomaly"),
    DB = "db_sheriff.db",
    FILE = "m.明慎台系统.xlsx",
    TABLE = "SheriffAnomaly",
    COMMAND = "select BinData from `SheriffAnomaly` where CriminalId=?",
    KEY_PREFIX = "SheriffAnomalyByCriminalId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSheriffAnomalyByCriminalId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSheriffAnomalyByCriminalId.GetConfig"),
    CONFIG_STAT_PREFIX = "configSheriffAnomalyByCriminalId.GetConfig(";
exports.configSheriffAnomalyByCriminalId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            f = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (f) {
            if (n) {
                var e = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (t) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (f = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["CriminalId", o])) {
                e = void 0;
                if ([f, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["CriminalId", o]),
                    f) {
                    const t = SheriffAnomaly_1.SheriffAnomaly.getRootAsSheriffAnomaly(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return n && (f = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(f, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SheriffAnomalyByCriminalId.js.map

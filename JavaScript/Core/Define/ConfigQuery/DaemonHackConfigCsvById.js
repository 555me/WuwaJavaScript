"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDaemonHackConfigCsvById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DaemonHackConfigCsv_1 = require("../Config/DaemonHackConfigCsv"),
    DB = "db_daemonhackconfigcsv.db",
    FILE = "k.可视化编辑/c.Csv/m.魔偶骇入玩法配置/*.csv*",
    TABLE = "DaemonHackConfigCsv",
    COMMAND = "select BinData from `DaemonHackConfigCsv` where Id=?",
    KEY_PREFIX = "DaemonHackConfigCsvById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDaemonHackConfigCsvById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDaemonHackConfigCsvById.GetConfig"),
    CONFIG_STAT_PREFIX = "configDaemonHackConfigCsvById.GetConfig(";
exports.configDaemonHackConfigCsvById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            C = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (C) {
            if (n) {
                var e = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (t) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (C = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                e = void 0;
                if ([C, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), C) {
                    const t = DaemonHackConfigCsv_1.DaemonHackConfigCsv.getRootAsDaemonHackConfigCsv(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return n && (C = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(C, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DaemonHackConfigCsvById.js.map

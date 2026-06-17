"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configWuWaGoLevelCsvByKey = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    WuWaGoLevelCsv_1 = require("../Config/WuWaGoLevelCsv"),
    DB = "db_wuwagolevelcsv.db",
    FILE = "k.可视化编辑/c.Csv/m.鸣潮GO关卡配置/*.csv*",
    TABLE = "WuWaGoLevelCsv",
    COMMAND = "select BinData from `WuWaGoLevelCsv` where Key=?",
    KEY_PREFIX = "WuWaGoLevelCsvByKey",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWuWaGoLevelCsvByKey.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configWuWaGoLevelCsvByKey.GetConfig"),
    CONFIG_STAT_PREFIX = "configWuWaGoLevelCsvByKey.GetConfig(";
exports.configWuWaGoLevelCsvByKey = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (e) {
                var t = KEY_PREFIX + `#${o})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (C) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (i = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Key", o])) {
                t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Key", o]), i) {
                    const C = WuWaGoLevelCsv_1.WuWaGoLevelCsv.getRootAsWuWaGoLevelCsv(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(t.buffer)));
                    return e && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WuWaGoLevelCsvByKey.js.map

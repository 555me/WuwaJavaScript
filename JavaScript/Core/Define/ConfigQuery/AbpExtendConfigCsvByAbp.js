"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configAbpExtendConfigCsvByAbp = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    AbpExtendConfigCsv_1 = require("../Config/AbpExtendConfigCsv"),
    DB = "db_abpextendconfigcsv.db",
    FILE = "k.可视化编辑/c.Csv/a.ABP配置扩展表/*.csv*",
    TABLE = "AbpExtendConfigCsv",
    COMMAND = "select BinData from `AbpExtendConfigCsv` where Abp=?",
    KEY_PREFIX = "AbpExtendConfigCsvByAbp",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configAbpExtendConfigCsvByAbp.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configAbpExtendConfigCsvByAbp.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configAbpExtendConfigCsvByAbp.GetConfigList(";
exports.configAbpExtendConfigCsvByAbp = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (n) {
                var C = KEY_PREFIX + `#${o})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (f) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (t = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, o, ...logPair)) {
                const f = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["Abp", o])) break;
                    var e = void 0;
                    if ([t, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Abp", o]), !t)
                        return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                            getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                            .Stop();
                    e = AbpExtendConfigCsv_1.AbpExtendConfigCsv.getRootAsAbpExtendConfigCsv(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    f.push(e)
                }
                return n && (C = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(C, f, f.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=AbpExtendConfigCsvByAbp.js.map

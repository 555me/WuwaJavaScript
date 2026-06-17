"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configQteInputActionMappingByQteInputActionName = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    QteInputActionMapping_1 = require("../Config/QteInputActionMapping"),
    DB = "db_input_settings.db",
    FILE = "s.输入配置.xlsx",
    TABLE = "QteInputActionMapping",
    COMMAND = "select BinData from `QteInputActionMapping` where QteInputActionName=?",
    KEY_PREFIX = "QteInputActionMappingByQteInputActionName",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configQteInputActionMappingByQteInputActionName.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph(
    "configQteInputActionMappingByQteInputActionName.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configQteInputActionMappingByQteInputActionName.GetConfigList(";
exports.configQteInputActionMappingByQteInputActionName = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${t})`),
            i = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (n) {
                var e = KEY_PREFIX + `#${t})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (i = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, t, ...logPair)) {
                const g = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["QteInputActionName",
                            t
                        ])) break;
                    var a = void 0;
                    if ([i, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "QteInputActionName", t
                        ]), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = QteInputActionMapping_1.QteInputActionMapping.getRootAsQteInputActionMapping(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    g.push(a)
                }
                return n && (e = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, g, g.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=QteInputActionMappingByQteInputActionName.js.map

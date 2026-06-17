"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configQteInputActionMappingByQteInputActionId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    QteInputActionMapping_1 = require("../Config/QteInputActionMapping"),
    DB = "db_input_settings.db",
    FILE = "s.输入配置.xlsx",
    TABLE = "QteInputActionMapping",
    COMMAND = "select BinData from `QteInputActionMapping` where QteInputActionId=?",
    KEY_PREFIX = "QteInputActionMappingByQteInputActionId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configQteInputActionMappingByQteInputActionId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configQteInputActionMappingByQteInputActionId.GetConfig"),
    CONFIG_STAT_PREFIX = "configQteInputActionMappingByQteInputActionId.GetConfig(";
exports.configQteInputActionMappingByQteInputActionId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            i = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (t) {
                var e = KEY_PREFIX + `#${n})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["QteInputActionId", n])) {
                e = void 0;
                if ([i, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["QteInputActionId",
                        n
                    ]), i) {
                    const g = QteInputActionMapping_1.QteInputActionMapping.getRootAsQteInputActionMapping(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return t && (i = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, g)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=QteInputActionMappingByQteInputActionId.js.map

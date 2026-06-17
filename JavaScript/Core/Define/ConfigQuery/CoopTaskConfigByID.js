"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configCoopTaskConfigByID = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    CoopTaskConfig_1 = require("../Config/CoopTaskConfig"),
    DB = "db_cooprolelevel.db",
    FILE = "c.3.2coop活动.xlsx",
    TABLE = "CoopTaskConfig",
    COMMAND = "select BinData from `CoopTaskConfig` where Id=?",
    KEY_PREFIX = "CoopTaskConfigByID",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configCoopTaskConfigByID.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configCoopTaskConfigByID.GetConfig"),
    CONFIG_STAT_PREFIX = "configCoopTaskConfigByID.GetConfig(";
exports.configCoopTaskConfigByID = {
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
                var t = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (e) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (C = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                t = void 0;
                if ([C, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), C) {
                    const e = CoopTaskConfig_1.CoopTaskConfig.getRootAsCoopTaskConfig(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(t.buffer)));
                    return n && (C = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(C, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=CoopTaskConfigByID.js.map

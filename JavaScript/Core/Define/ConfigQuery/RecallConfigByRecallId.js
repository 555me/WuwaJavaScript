"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRecallConfigByRecallId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RecallConfig_1 = require("../Config/RecallConfig"),
    DB = "db_questrecall.db",
    FILE = "r.任务回顾.xlsx",
    TABLE = "RecallConfig",
    COMMAND = "select BinData from `RecallConfig` where RecallId=?",
    KEY_PREFIX = "RecallConfigByRecallId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRecallConfigByRecallId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRecallConfigByRecallId.GetConfig"),
    CONFIG_STAT_PREFIX = "configRecallConfigByRecallId.GetConfig(";
exports.configRecallConfigByRecallId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            i = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (n) {
                var t = KEY_PREFIX + `#${o})`;
                const l = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (l) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), l
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["RecallId", o])) {
                t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RecallId", o]),
                    i) {
                    const l = RecallConfig_1.RecallConfig.getRootAsRecallConfig(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(t.buffer)));
                    return n && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, l)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RecallConfigByRecallId.js.map

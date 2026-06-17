"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKSCBuffById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KSCBuff_1 = require("../Config/KSCBuff"),
    DB = "db_tdbuff.db",
    FILE = "s.SimpleCombatBuff.xlsx",
    TABLE = "KSCBuff",
    COMMAND = "select BinData from `KSCBuff` where Id=?",
    KEY_PREFIX = "KSCBuffById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKSCBuffById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configKSCBuffById.GetConfig"),
    CONFIG_STAT_PREFIX = "configKSCBuffById.GetConfig(";
exports.configKSCBuffById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var f = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            t = (f?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (n) {
                var i = KEY_PREFIX + `#${o})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (C) return f?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), t) {
                    const C = KSCBuff_1.KSCBuff.getRootAsKSCBuff(new byte_buffer_1.ByteBuffer(new Uint8Array(i
                        .buffer)));
                    return n && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), f?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        f?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KSCBuffById.js.map

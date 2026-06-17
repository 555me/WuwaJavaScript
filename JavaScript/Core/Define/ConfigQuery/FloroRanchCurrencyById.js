"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFloroRanchCurrencyById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FloroRanchCurrency_1 = require("../Config/FloroRanchCurrency"),
    DB = "db_flororanch.db",
    FILE = "f.弗洛洛牧场.xlsx",
    TABLE = "FloroRanchCurrency",
    COMMAND = "select BinData from `FloroRanchCurrency` where Id=?",
    KEY_PREFIX = "FloroRanchCurrencyById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFloroRanchCurrencyById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFloroRanchCurrencyById.GetConfig"),
    CONFIG_STAT_PREFIX = "configFloroRanchCurrencyById.GetConfig(";
exports.configFloroRanchCurrencyById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var r = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            e = (r?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (n) {
                var i = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (t) return r?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                i = void 0;
                if ([e, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), e) {
                    const t = FloroRanchCurrency_1.FloroRanchCurrency.getRootAsFloroRanchCurrency(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), r?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        r?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FloroRanchCurrencyById.js.map

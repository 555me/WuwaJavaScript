"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPinballDamageById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PinballDamage_1 = require("../Config/PinballDamage"),
    DB = "db_pinballbattle.db",
    FILE = "x.星弹奇游_局内.xlsx",
    TABLE = "PinballDamage",
    COMMAND = "select BinData from `PinballDamage` where Id=?",
    KEY_PREFIX = "PinballDamageById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPinballDamageById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPinballDamageById.GetConfig"),
    CONFIG_STAT_PREFIX = "configPinballDamageById.GetConfig(";
exports.configPinballDamageById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        "bigint" == typeof n && (n = (0, ConfigCommon_1.toNumberTemp)(n)), ConfigCommon_1.ConfigCommon
            .AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            a = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a) {
            if (o) {
                var t = KEY_PREFIX + `#${n})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (e) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (a = ConfigCommon_1.ConfigCommon.BindFloat64(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                t = void 0;
                if ([a, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), a) {
                    const e = PinballDamage_1.PinballDamage.getRootAsPinballDamage(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(t.buffer)));
                    return o && (a = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PinballDamageById.js.map

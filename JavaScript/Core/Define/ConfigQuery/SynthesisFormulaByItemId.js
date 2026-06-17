"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSynthesisFormulaByItemId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SynthesisFormula_1 = require("../Config/SynthesisFormula"),
    DB = "db_compose.db",
    FILE = "h.合成.xlsx",
    TABLE = "SynthesisFormula",
    COMMAND = "select BinData from `SynthesisFormula` where ItemId=?",
    KEY_PREFIX = "SynthesisFormulaByItemId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSynthesisFormulaByItemId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSynthesisFormulaByItemId.GetConfig"),
    CONFIG_STAT_PREFIX = "configSynthesisFormulaByItemId.GetConfig(";
exports.configSynthesisFormulaByItemId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (n) {
                var e = KEY_PREFIX + `#${o})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (m) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !1, ...logPair, ["ItemId", o])) {
                e = void 0;
                if ([i, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ItemId", o]), i) {
                    const m = SynthesisFormula_1.SynthesisFormula.getRootAsSynthesisFormula(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return n && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, m)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SynthesisFormulaByItemId.js.map

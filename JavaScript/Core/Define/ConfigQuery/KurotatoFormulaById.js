"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoFormulaById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoFormula_1 = require("../Config/KurotatoFormula"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_局内.xlsx",
    TABLE = "KurotatoFormula",
    COMMAND = "select BinData from `KurotatoFormula` where Id=?",
    KEY_PREFIX = "KurotatoFormulaById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoFormulaById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoFormulaById.GetConfig"),
    CONFIG_STAT_PREFIX = "configKurotatoFormulaById.GetConfig(";
exports.configKurotatoFormulaById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (t) {
                var a = KEY_PREFIX + `#${o})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (r) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                a = void 0;
                if ([i, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), i) {
                    const r = KurotatoFormula_1.KurotatoFormula.getRootAsKurotatoFormula(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(a.buffer)));
                    return t && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoFormulaById.js.map

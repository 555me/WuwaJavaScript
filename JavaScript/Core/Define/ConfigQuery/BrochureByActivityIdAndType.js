"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configBrochureByActivityIdAndType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    Brochure_1 = require("../Config/Brochure"),
    DB = "db_brochure.db",
    FILE = "c.册子玩法.xlsx",
    TABLE = "Brochure",
    COMMAND = "select BinData from `Brochure` where ActivityId=? AND Type=?",
    KEY_PREFIX = "BrochureByActivityIdAndType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configBrochureByActivityIdAndType.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configBrochureByActivityIdAndType.GetConfig"),
    CONFIG_STAT_PREFIX = "configBrochureByActivityIdAndType.GetConfig(";
exports.configBrochureByActivityIdAndType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${n})`),
            e = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (i) {
                var r = KEY_PREFIX + `#${o}#${n})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (C) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["ActivityId", o], ["Type", n])) {
                r = void 0;
                if ([e, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", o], [
                        "Type", n
                    ]), e) {
                    const C = Brochure_1.Brochure.getRootAsBrochure(new byte_buffer_1.ByteBuffer(new Uint8Array(
                        r.buffer)));
                    return i && (e = KEY_PREFIX + `#${o}#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=BrochureByActivityIdAndType.js.map

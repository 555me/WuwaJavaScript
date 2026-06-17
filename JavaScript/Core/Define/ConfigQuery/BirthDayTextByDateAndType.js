"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configBirthDayTextByDateAndType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    BirthDayText_1 = require("../Config/BirthDayText"),
    DB = "db_birthday.db",
    FILE = "s.生日.xlsx",
    TABLE = "BirthDayText",
    COMMAND = "select BinData from `BirthDayText` where Date=? And DateType=?",
    KEY_PREFIX = "BirthDayTextByDateAndType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configBirthDayTextByDateAndType.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configBirthDayTextByDateAndType.GetConfig"),
    CONFIG_STAT_PREFIX = "configBirthDayTextByDateAndType.GetConfig(";
exports.configBirthDayTextByDateAndType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (t, o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t}#${o})`),
            i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (e) {
                var a = KEY_PREFIX + `#${t}#${o})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (C) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["Date", t], ["DateType", o])) {
                a = void 0;
                if ([i, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Date", t], [
                        "DateType", o
                    ]), i) {
                    const C = BirthDayText_1.BirthDayText.getRootAsBirthDayText(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(a.buffer)));
                    return e && (i = KEY_PREFIX + `#${t}#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=BirthDayTextByDateAndType.js.map

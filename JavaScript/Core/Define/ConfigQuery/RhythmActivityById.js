"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRhythmActivityById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RhythmActivity_1 = require("../Config/RhythmActivity"),
    DB = "db_rhythmship.db",
    FILE = "j.节奏飞船_局外.xlsx",
    TABLE = "RhythmActivity",
    COMMAND = "select BinData from `RhythmActivity` where Id=?",
    KEY_PREFIX = "RhythmActivityById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRhythmActivityById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRhythmActivityById.GetConfig"),
    CONFIG_STAT_PREFIX = "configRhythmActivityById.GetConfig(";
exports.configRhythmActivityById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (t, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`),
            n = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (i) {
                var e = KEY_PREFIX + `#${t})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (C) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t])) {
                e = void 0;
                if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), n) {
                    const C = RhythmActivity_1.RhythmActivity.getRootAsRhythmActivity(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return i && (n = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RhythmActivityById.js.map

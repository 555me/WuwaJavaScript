"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configAtmosphereLevelByActivityIdAndLevel = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    AtmosphereLevel_1 = require("../Config/AtmosphereLevel"),
    DB = "db_spring26.db",
    FILE = "c.3.1春节活动外围.xlsx",
    TABLE = "AtmosphereLevel",
    COMMAND = "select BinData from `AtmosphereLevel` where ActivityId=? AND Level=?",
    KEY_PREFIX = "AtmosphereLevelByActivityIdAndLevel",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configAtmosphereLevelByActivityIdAndLevel.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configAtmosphereLevelByActivityIdAndLevel.GetConfig"),
    CONFIG_STAT_PREFIX = "configAtmosphereLevelByActivityIdAndLevel.GetConfig(";
exports.configAtmosphereLevelByActivityIdAndLevel = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e}#${o})`),
            i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (t) {
                var C = KEY_PREFIX + `#${e}#${o})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (m) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["ActivityId", e], ["Level", o])) {
                C = void 0;
                if ([i, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", e], [
                        "Level", o
                    ]), i) {
                    const m = AtmosphereLevel_1.AtmosphereLevel.getRootAsAtmosphereLevel(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(C.buffer)));
                    return t && (i = KEY_PREFIX + `#${e}#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, m)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=AtmosphereLevelByActivityIdAndLevel.js.map

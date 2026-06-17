"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMotorFightMainLevelByInstId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MotorFightMainLevel_1 = require("../Config/MotorFightMainLevel"),
    DB = "db_motorfight.db",
    FILE = "m.摩托战斗_局内.xlsx",
    TABLE = "MotorFightMainLevel",
    COMMAND = "select BinData from `MotorFightMainLevel` where InstId=?",
    KEY_PREFIX = "MotorFightMainLevelByInstId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMotorFightMainLevelByInstId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMotorFightMainLevelByInstId.GetConfig"),
    CONFIG_STAT_PREFIX = "configMotorFightMainLevelByInstId.GetConfig(";
exports.configMotorFightMainLevelByInstId = {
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
                var e = KEY_PREFIX + `#${o})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["InstId", o])) {
                e = void 0;
                if ([i, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["InstId", o]), i) {
                    const g = MotorFightMainLevel_1.MotorFightMainLevel.getRootAsMotorFightMainLevel(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return t && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, g)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MotorFightMainLevelByInstId.js.map

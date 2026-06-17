"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMotorFightSubLevelBySubLevelId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MotorFightSubLevel_1 = require("../Config/MotorFightSubLevel"),
    DB = "db_motorfight.db",
    FILE = "m.摩托战斗_局内.xlsx",
    TABLE = "MotorFightSubLevel",
    COMMAND = "select BinData from `MotorFightSubLevel` where SubLevelId=?",
    KEY_PREFIX = "MotorFightSubLevelBySubLevelId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMotorFightSubLevelBySubLevelId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMotorFightSubLevelBySubLevelId.GetConfig"),
    CONFIG_STAT_PREFIX = "configMotorFightSubLevelBySubLevelId.GetConfig(";
exports.configMotorFightSubLevelBySubLevelId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (e) {
                var n = KEY_PREFIX + `#${o})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (g) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["SubLevelId", o])) {
                n = void 0;
                if ([i, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["SubLevelId", o]),
                    i) {
                    const g = MotorFightSubLevel_1.MotorFightSubLevel.getRootAsMotorFightSubLevel(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(n.buffer)));
                    return e && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, g)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MotorFightSubLevelBySubLevelId.js.map

"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMotorFightTaskById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MotorFightTask_1 = require("../Config/MotorFightTask"),
    DB = "db_motorfight.db",
    FILE = "m.摩托战斗_局外.xlsx",
    TABLE = "MotorFightTask",
    COMMAND = "select BinData from `MotorFightTask` where Id=?",
    KEY_PREFIX = "MotorFightTaskById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMotorFightTaskById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMotorFightTaskById.GetConfig"),
    CONFIG_STAT_PREFIX = "configMotorFightTaskById.GetConfig(";
exports.configMotorFightTaskById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (t) {
                var e = KEY_PREFIX + `#${o})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                e = void 0;
                if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), n) {
                    const g = MotorFightTask_1.MotorFightTask.getRootAsMotorFightTask(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return t && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, g)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MotorFightTaskById.js.map

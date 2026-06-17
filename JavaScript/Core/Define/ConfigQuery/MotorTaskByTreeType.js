"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMotorTaskByTreeType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MotorTask_1 = require("../Config/MotorTask"),
    DB = "db_motor.db",
    FILE = "m.摩托车.xlsx",
    TABLE = "MotorTask",
    COMMAND = "select BinData from `MotorTask` where TreeType=?",
    KEY_PREFIX = "MotorTaskByTreeType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMotorTaskByTreeType.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configMotorTaskByTreeType.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configMotorTaskByTreeType.GetConfigList(";
exports.configMotorTaskByTreeType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (t) {
                var i = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (a) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["TreeType", o]))
                break;
                    var r = void 0;
                    if ([e, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TreeType", o]),
                        !e) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    r = MotorTask_1.MotorTask.getRootAsMotorTask(new byte_buffer_1.ByteBuffer(new Uint8Array(r
                        .buffer)));
                    a.push(r)
                }
                return t && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, a, a.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MotorTaskByTreeType.js.map

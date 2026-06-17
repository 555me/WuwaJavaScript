"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRhythmTaskByActivityIdAndTaskTab = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RhythmTask_1 = require("../Config/RhythmTask"),
    DB = "db_rhythmship.db",
    FILE = "j.节奏飞船_局外.xlsx",
    TABLE = "RhythmTask",
    COMMAND = "select BinData from `RhythmTask` where ActivityId=? And TaskTab=?",
    KEY_PREFIX = "RhythmTaskByActivityIdAndTaskTab",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRhythmTaskByActivityIdAndTaskTab.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRhythmTaskByActivityIdAndTaskTab.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configRhythmTaskByActivityIdAndTaskTab.GetConfigList(";
exports.configRhythmTaskByActivityIdAndTaskTab = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t, o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${t}#${o})`),
            a = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a) {
            if (i) {
                var e = KEY_PREFIX + `#${t}#${o})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (m) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, o, ...logPair)) {
                const m = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", t], [
                            "TaskTab", o
                        ])) break;
                    var C = void 0;
                    if ([a, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            t], ["TaskTab", o]), !a) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...
                            logPair), n?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon
                        .AllConfigStatementStat.Stop();
                    C = RhythmTask_1.RhythmTask.getRootAsRhythmTask(new byte_buffer_1.ByteBuffer(new Uint8Array(
                        C.buffer)));
                    m.push(C)
                }
                return i && (e = KEY_PREFIX + `#${t}#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, m, m
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RhythmTaskByActivityIdAndTaskTab.js.map

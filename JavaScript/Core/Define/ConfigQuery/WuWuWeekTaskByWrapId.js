"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configWuWuWeekTaskByWrapId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    WuWuWeekTask_1 = require("../Config/WuWuWeekTask"),
    DB = "db_wuwutask.db",
    FILE = "w.呜呜签到.xlsx",
    TABLE = "WuWuWeekTask",
    COMMAND = "select BinData from `WuWuWeekTask` where WrapId=?",
    KEY_PREFIX = "WuWuWeekTaskByWrapId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWuWuWeekTaskByWrapId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configWuWuWeekTaskByWrapId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configWuWuWeekTaskByWrapId.GetConfigList(";
exports.configWuWuWeekTaskByWrapId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            e = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (n) {
                var t = KEY_PREFIX + `#${o})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (C) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["WrapId", o])) break;
                    var a = void 0;
                    if ([e, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["WrapId", o]), !
                        e) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = WuWuWeekTask_1.WuWuWeekTask.getRootAsWuWuWeekTask(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(a.buffer)));
                    C.push(a)
                }
                return n && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, C, C.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WuWuWeekTaskByWrapId.js.map

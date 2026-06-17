"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configNewbieMainActTaskByTabId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    NewbieMainActTask_1 = require("../Config/NewbieMainActTask"),
    DB = "db_newplayersupportactivityv2.db",
    FILE = "x.新手主线奖励新.xlsx",
    TABLE = "NewbieMainActTask",
    COMMAND = "select BinData from `NewbieMainActTask` where TabId=?",
    KEY_PREFIX = "NewbieMainActTaskByTabId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configNewbieMainActTaskByTabId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configNewbieMainActTaskByTabId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configNewbieMainActTaskByTabId.GetConfigList(";
exports.configNewbieMainActTaskByTabId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (o) {
                var e = KEY_PREFIX + `#${i})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (C) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["TabId", i])) break;
                    var a = void 0;
                    if ([t, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TabId", i]), !
                        t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = NewbieMainActTask_1.NewbieMainActTask.getRootAsNewbieMainActTask(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(a.buffer)));
                    C.push(a)
                }
                return o && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, C, C.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=NewbieMainActTaskByTabId.js.map

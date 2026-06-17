"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRealmBetweenTaskByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RealmBetweenTask_1 = require("../Config/RealmBetweenTask"),
    DB = "db_realmbetween.db",
    FILE = "q.千岛路书3.5.xlsx",
    TABLE = "RealmBetweenTask",
    COMMAND = "select BinData from `RealmBetweenTask` where ActivityId=?",
    KEY_PREFIX = "RealmBetweenTaskByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRealmBetweenTaskByActivityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRealmBetweenTaskByActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configRealmBetweenTaskByActivityId.GetConfigList(";
exports.configRealmBetweenTaskByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${t})`),
            o = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o) {
            if (e) {
                var n = KEY_PREFIX + `#${t})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (C) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", t]))
                        break;
                    var a = void 0;
                    if ([o, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            t]), !o) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = RealmBetweenTask_1.RealmBetweenTask.getRootAsRealmBetweenTask(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(a.buffer)));
                    C.push(a)
                }
                return e && (n = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, C, C.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RealmBetweenTaskByActivityId.js.map

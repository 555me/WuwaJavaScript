"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRealmBetweenAreaByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RealmBetweenArea_1 = require("../Config/RealmBetweenArea"),
    DB = "db_realmbetween.db",
    FILE = "q.千岛路书3.5.xlsx",
    TABLE = "RealmBetweenArea",
    COMMAND = "select BinData from `RealmBetweenArea` where ActivityId=?",
    KEY_PREFIX = "RealmBetweenAreaByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRealmBetweenAreaByActivityId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRealmBetweenAreaByActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configRealmBetweenAreaByActivityId.GetConfigList(";
exports.configRealmBetweenAreaByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (e, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${e})`),
            o = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o) {
            if (t) {
                var n = KEY_PREFIX + `#${e})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (r) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair)) {
                const r = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", e]))
                        break;
                    var a = void 0;
                    if ([o, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            e]), !o) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = RealmBetweenArea_1.RealmBetweenArea.getRootAsRealmBetweenArea(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(a.buffer)));
                    r.push(a)
                }
                return t && (n = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, r, r.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RealmBetweenAreaByActivityId.js.map

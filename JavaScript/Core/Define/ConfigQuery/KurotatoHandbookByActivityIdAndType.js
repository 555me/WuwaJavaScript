"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoHandbookByActivityIdAndType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoHandbook_1 = require("../Config/KurotatoHandbook"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_局外.xlsx",
    TABLE = "KurotatoHandbook",
    COMMAND = "select BinData from `KurotatoHandbook` where ActivityId=? And Type=?",
    KEY_PREFIX = "KurotatoHandbookByActivityIdAndType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoHandbookByActivityIdAndType.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoHandbookByActivityIdAndType.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configKurotatoHandbookByActivityIdAndType.GetConfigList(";
exports.configKurotatoHandbookByActivityIdAndType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, t, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${t})`),
            a = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a) {
            if (n) {
                var e = KEY_PREFIX + `#${o}#${t})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, t, ...logPair)) {
                const r = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", o], [
                            "Type", t
                        ])) break;
                    var C = void 0;
                    if ([a, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            o], ["Type", t]), !a) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...
                        logPair), i?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon
                        .AllConfigStatementStat.Stop();
                    C = KurotatoHandbook_1.KurotatoHandbook.getRootAsKurotatoHandbook(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(C.buffer)));
                    r.push(C)
                }
                return n && (e = KEY_PREFIX + `#${o}#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r, r
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoHandbookByActivityIdAndType.js.map

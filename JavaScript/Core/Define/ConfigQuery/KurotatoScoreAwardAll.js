"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoScoreAwardAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoScoreAward_1 = require("../Config/KurotatoScoreAward"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_局外.xlsx",
    TABLE = "KurotatoScoreAward",
    COMMAND = "select BinData from `KurotatoScoreAward`",
    KEY_PREFIX = "KurotatoScoreAwardAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoScoreAwardAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoScoreAwardAll.GetConfigList");
exports.configKurotatoScoreAwardAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var t;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), t =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var n = KEY_PREFIX + ")";
                const r = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (r) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), r
            }
            const r = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !t)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                i = KurotatoScoreAward_1.KurotatoScoreAward.getRootAsKurotatoScoreAward(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(i.buffer)));
                r.push(i)
            }
            return o && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, r, r.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoScoreAwardAll.js.map

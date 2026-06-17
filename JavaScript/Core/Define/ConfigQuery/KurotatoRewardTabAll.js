"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoRewardTabAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoRewardTab_1 = require("../Config/KurotatoRewardTab"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_局外.xlsx",
    TABLE = "KurotatoRewardTab",
    COMMAND = "select BinData from `KurotatoRewardTab`",
    KEY_PREFIX = "KurotatoRewardTabAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoRewardTabAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoRewardTabAll.GetConfigList");
exports.configKurotatoRewardTabAll = {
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
                const a = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (a) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), a
            }
            const a = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !t)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                i = KurotatoRewardTab_1.KurotatoRewardTab.getRootAsKurotatoRewardTab(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(i.buffer)));
                a.push(i)
            }
            return o && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, a, a.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoRewardTabAll.js.map

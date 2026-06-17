"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoPropertyAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoProperty_1 = require("../Config/KurotatoProperty"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_局内.xlsx",
    TABLE = "KurotatoProperty",
    COMMAND = "select BinData from `KurotatoProperty`",
    KEY_PREFIX = "KurotatoPropertyAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoPropertyAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoPropertyAll.GetConfigList");
exports.configKurotatoPropertyAll = {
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
                i = KurotatoProperty_1.KurotatoProperty.getRootAsKurotatoProperty(new byte_buffer_1.ByteBuffer(
                    new Uint8Array(i.buffer)));
                r.push(i)
            }
            return o && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, r, r.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoPropertyAll.js.map

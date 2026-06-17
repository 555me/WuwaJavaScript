"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoCharacterUpgradeAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoCharacterUpgrade_1 = require("../Config/KurotatoCharacterUpgrade"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_角色.xlsx",
    TABLE = "KurotatoCharacterUpgrade",
    COMMAND = "select BinData from `KurotatoCharacterUpgrade`",
    KEY_PREFIX = "KurotatoCharacterUpgradeAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoCharacterUpgradeAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoCharacterUpgradeAll.GetConfigList");
exports.configKurotatoCharacterUpgradeAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var t;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), t =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var r = KEY_PREFIX + ")";
                const n = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (n) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), n
            }
            const n = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var a = void 0;
                if ([t, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !t)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                a = KurotatoCharacterUpgrade_1.KurotatoCharacterUpgrade.getRootAsKurotatoCharacterUpgrade(
                    new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                n.push(a)
            }
            return o && (r = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(r, n, n.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), n
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoCharacterUpgradeAll.js.map

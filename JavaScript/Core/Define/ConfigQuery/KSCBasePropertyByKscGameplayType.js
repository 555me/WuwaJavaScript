"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKSCBasePropertyByKscGameplayType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KSCBaseProperty_1 = require("../Config/KSCBaseProperty"),
    DB = "db_kscproperty.db",
    FILE = "s.SimpleCombat属性.xlsx",
    TABLE = "KSCBaseProperty",
    COMMAND = "select BinData from `KSCBaseProperty` where KscGameplayType=?",
    KEY_PREFIX = "KSCBasePropertyByKscGameplayType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKSCBasePropertyByKscGameplayType.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configKSCBasePropertyByKscGameplayType.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configKSCBasePropertyByKscGameplayType.GetConfigList(";
exports.configKSCBasePropertyByKscGameplayType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (e) {
                var i = KEY_PREFIX + `#${o})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (r) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const r = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["KscGameplayType",
                        o])) break;
                    var a = void 0;
                    if ([n, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "KscGameplayType", o
                        ]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = KSCBaseProperty_1.KSCBaseProperty.getRootAsKSCBaseProperty(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(a.buffer)));
                    r.push(a)
                }
                return e && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, r, r.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KSCBasePropertyByKscGameplayType.js.map

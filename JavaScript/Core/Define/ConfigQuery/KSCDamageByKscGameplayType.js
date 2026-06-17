"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKSCDamageByKscGameplayType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KSCDamage_1 = require("../Config/KSCDamage"),
    DB = "db_kscdamage.db",
    FILE = "s.SimpleCombat结算.xlsx",
    TABLE = "KSCDamage",
    COMMAND = "select BinData from `KSCDamage` where KscGameplayType=?",
    KEY_PREFIX = "KSCDamageByKscGameplayType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKSCDamageByKscGameplayType.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configKSCDamageByKscGameplayType.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configKSCDamageByKscGameplayType.GetConfigList(";
exports.configKSCDamageByKscGameplayType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var a = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            n = (a?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (e) {
                var i = KEY_PREFIX + `#${o})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (C) return a?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["KscGameplayType",
                        o])) break;
                    var t = void 0;
                    if ([n, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "KscGameplayType", o
                        ]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    t = KSCDamage_1.KSCDamage.getRootAsKSCDamage(new byte_buffer_1.ByteBuffer(new Uint8Array(t
                        .buffer)));
                    C.push(t)
                }
                return e && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, C, C.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        a?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KSCDamageByKscGameplayType.js.map

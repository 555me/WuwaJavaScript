"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoExpByLevelAndActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoExp_1 = require("../Config/KurotatoExp"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_局内.xlsx",
    TABLE = "KurotatoExp",
    COMMAND = "select BinData from `KurotatoExp` where RoleLevel=? AND ActivityId=?",
    KEY_PREFIX = "KurotatoExpByLevelAndActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoExpByLevelAndActivityId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoExpByLevelAndActivityId.GetConfig"),
    CONFIG_STAT_PREFIX = "configKurotatoExpByLevelAndActivityId.GetConfig(",
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoExpByLevelAndActivityId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configKurotatoExpByLevelAndActivityId.GetConfigList(";
exports.configKurotatoExpByLevelAndActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, t, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${t})`),
            e = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (n) {
                var C = KEY_PREFIX + `#${o}#${t})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (g) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, t, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["RoleLevel", o], ["ActivityId", t])) {
                C = void 0;
                if ([e, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleLevel", o], [
                        "ActivityId", t
                    ]), e) {
                    const g = KurotatoExp_1.KurotatoExp.getRootAsKurotatoExp(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(C.buffer)));
                    return n && (e = KEY_PREFIX + `#${o}#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, g)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    },
    GetConfigList: (o, t, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${t})`),
            e = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (n) {
                var C = KEY_PREFIX + `#${o}#${t})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (a) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, t, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["RoleLevel", o], [
                            "ActivityId", t
                        ])) break;
                    var g = void 0;
                    if ([e, g] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleLevel", o],
                            ["ActivityId", t]), !e) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...
                            logPair), i?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon
                        .AllConfigStatementStat.Stop();
                    g = KurotatoExp_1.KurotatoExp.getRootAsKurotatoExp(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(g.buffer)));
                    a.push(g)
                }
                return n && (C = KEY_PREFIX + `#${o}#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(C, a, a
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoExpByLevelAndActivityId.js.map

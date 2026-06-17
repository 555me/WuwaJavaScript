"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configNpcGroupPerformConfigByRoleIdAndNpcPerformMark = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    NpcGroupPerformConfig_1 = require("../Config/NpcGroupPerformConfig"),
    DB = "db_npcgroupperformconfig.db",
    FILE = "k.可视化编辑/c.Csv/n.NPC组合表演配置/*.csv*",
    TABLE = "NpcGroupPerformConfig",
    COMMAND = "select BinData from `NpcGroupPerformConfig` where PerformMark=? And RoleId=? And NpcType=?",
    KEY_PREFIX = "NpcGroupPerformConfigByRoleIdAndNpcPerformMark",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configNpcGroupPerformConfigByRoleIdAndNpcPerformMark.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph(
        "configNpcGroupPerformConfigByRoleIdAndNpcPerformMark.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configNpcGroupPerformConfigByRoleIdAndNpcPerformMark.GetConfigList(";
exports.configNpcGroupPerformConfigByRoleIdAndNpcPerformMark = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n, r, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${n}#${r})`),
            f = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (f) {
            if (i) {
                var t = KEY_PREFIX + `#${o}#${n}#${r})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (g) return e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (f = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, n, ...logPair) && ConfigCommon_1.ConfigCommon.BindString(
                    handleId, 3, r, ...logPair)) {
                const g = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["PerformMark", o], [
                            "RoleId", n
                        ], ["NpcType", r])) break;
                    var C = void 0;
                    if ([f, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["PerformMark",
                            o], ["RoleId", n], ["NpcType", r]), !f) return ConfigCommon_1.ConfigCommon.Reset(
                            handleId, ...logPair), e?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1
                        .ConfigCommon.AllConfigStatementStat.Stop();
                    C = NpcGroupPerformConfig_1.NpcGroupPerformConfig.getRootAsNpcGroupPerformConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(C.buffer)));
                    g.push(C)
                }
                return i && (t = KEY_PREFIX + `#${o}#${n}#${r})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, g, g
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=NpcGroupPerformConfigByRoleIdAndNpcPerformMark.js.map

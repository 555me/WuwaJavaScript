"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configNpcGroupPerformConfigByRoleIdAndNpcPerformType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    NpcGroupPerformConfig_1 = require("../Config/NpcGroupPerformConfig"),
    DB = "db_npcgroupperformconfig.db",
    FILE = "k.可视化编辑/c.Csv/n.NPC组合表演配置/*.csv*",
    TABLE = "NpcGroupPerformConfig",
    COMMAND = "select BinData from `NpcGroupPerformConfig` where PerformType=? And RoleId=? And NpcType=?",
    KEY_PREFIX = "NpcGroupPerformConfigByRoleIdAndNpcPerformType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configNpcGroupPerformConfigByRoleIdAndNpcPerformType.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph(
        "configNpcGroupPerformConfigByRoleIdAndNpcPerformType.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configNpcGroupPerformConfigByRoleIdAndNpcPerformType.GetConfigList(";
exports.configNpcGroupPerformConfigByRoleIdAndNpcPerformType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n, e, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var r = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${n}#${e})`),
            f = (r?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (f) {
            if (i) {
                var t = KEY_PREFIX + `#${o}#${n}#${e})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (g) return r?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (f = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, n, ...logPair) && ConfigCommon_1.ConfigCommon.BindString(
                    handleId, 3, e, ...logPair)) {
                const g = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["PerformType", o], [
                            "RoleId", n
                        ], ["NpcType", e])) break;
                    var C = void 0;
                    if ([f, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["PerformType",
                            o], ["RoleId", n], ["NpcType", e]), !f) return ConfigCommon_1.ConfigCommon.Reset(
                            handleId, ...logPair), r?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1
                        .ConfigCommon.AllConfigStatementStat.Stop();
                    C = NpcGroupPerformConfig_1.NpcGroupPerformConfig.getRootAsNpcGroupPerformConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(C.buffer)));
                    g.push(C)
                }
                return i && (t = KEY_PREFIX + `#${o}#${n}#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, g, g
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), r?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        r?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=NpcGroupPerformConfigByRoleIdAndNpcPerformType.js.map

"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configNpcGroupPerformConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    NpcGroupPerformConfig_1 = require("../Config/NpcGroupPerformConfig"),
    DB = "db_npcgroupperformconfig.db",
    FILE = "k.可视化编辑/c.Csv/n.NPC组合表演配置/*.csv*",
    TABLE = "NpcGroupPerformConfig",
    COMMAND = "select BinData from `NpcGroupPerformConfig` where Id=?",
    KEY_PREFIX = "NpcGroupPerformConfigById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configNpcGroupPerformConfigById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configNpcGroupPerformConfigById.GetConfig"),
    CONFIG_STAT_PREFIX = "configNpcGroupPerformConfigById.GetConfig(";
exports.configNpcGroupPerformConfigById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            r = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (r) {
            if (n) {
                var f = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(f);
                if (e) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (r = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                f = void 0;
                if ([r, f] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), r) {
                    const e = NpcGroupPerformConfig_1.NpcGroupPerformConfig.getRootAsNpcGroupPerformConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(f.buffer)));
                    return n && (r = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=NpcGroupPerformConfigById.js.map

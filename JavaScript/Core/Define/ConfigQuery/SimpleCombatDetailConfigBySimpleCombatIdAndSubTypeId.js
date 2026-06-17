"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SimpleCombatDetailConfig_1 = require("../Config/SimpleCombatDetailConfig"),
    DB = "db_simplecombatdetailconfig.db",
    FILE = "k.可视化编辑/c.Csv/s.SimpleCombat配置/*.csv*",
    TABLE = "SimpleCombatDetailConfig",
    COMMAND = "select BinData from `SimpleCombatDetailConfig` where SimpleCombatId=? and SubTypeId=?",
    KEY_PREFIX = "SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph(
        "configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId.GetConfig"),
    CONFIG_STAT_PREFIX = "configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId.GetConfig(";
exports.configSimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, i, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${i})`),
            e = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (n) {
                var C = KEY_PREFIX + `#${o}#${i})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (m) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, i, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["SimpleCombatId", o], ["SubTypeId", i])) {
                C = void 0;
                if ([e, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["SimpleCombatId",
                        o], ["SubTypeId", i]), e) {
                    const m = SimpleCombatDetailConfig_1.SimpleCombatDetailConfig
                        .getRootAsSimpleCombatDetailConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(C
                            .buffer)));
                    return n && (e = KEY_PREFIX + `#${o}#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, m)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SimpleCombatDetailConfigBySimpleCombatIdAndSubTypeId.js.map

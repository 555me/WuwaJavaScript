"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPrefabForCSharpConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PrefabForCSharpConfig_1 = require("../Config/PrefabForCSharpConfig"),
    DB = "db_prefab_csharp.db",
    FILE = "UniverseEditor/Entity/PrefabForCSharp.csv",
    TABLE = "PrefabForCSharpConfig",
    COMMAND = "select BinData from `PrefabForCSharpConfig` where Id=?",
    KEY_PREFIX = "PrefabForCSharpConfigById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPrefabForCSharpConfigById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPrefabForCSharpConfigById.GetConfig"),
    CONFIG_STAT_PREFIX = "configPrefabForCSharpConfigById.GetConfig(";
exports.configPrefabForCSharpConfigById = {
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
                var C = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (e) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (r = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                C = void 0;
                if ([r, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), r) {
                    const e = PrefabForCSharpConfig_1.PrefabForCSharpConfig.getRootAsPrefabForCSharpConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(C.buffer)));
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
//# sourceMappingURL=PrefabForCSharpConfigById.js.map

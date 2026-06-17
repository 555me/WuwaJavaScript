"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configLevelEntityForCSharpConfigByMapIdAndEntityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    LevelEntityForCSharpConfig_1 = require("../Config/LevelEntityForCSharpConfig"),
    DB = "db_level_entity_csharp.db",
    FILE = "UniverseEditor/Entity/LevelEntityForCSharp.csv",
    TABLE = "LevelEntityForCSharpConfig",
    COMMAND = "select BinData from `LevelEntityForCSharpConfig` where MapId=? and EntityId=?",
    KEY_PREFIX = "LevelEntityForCSharpConfigByMapIdAndEntityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configLevelEntityForCSharpConfigByMapIdAndEntityId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configLevelEntityForCSharpConfigByMapIdAndEntityId.GetConfig"),
    CONFIG_STAT_PREFIX = "configLevelEntityForCSharpConfigByMapIdAndEntityId.GetConfig(";
exports.configLevelEntityForCSharpConfigByMapIdAndEntityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n}#${o})`),
            e = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (t) {
                var C = KEY_PREFIX + `#${n}#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (a) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["MapId", n], ["EntityId", o])) {
                C = void 0;
                if ([e, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["MapId", n], [
                        "EntityId", o
                    ]), e) {
                    const a = LevelEntityForCSharpConfig_1.LevelEntityForCSharpConfig
                        .getRootAsLevelEntityForCSharpConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(C
                            .buffer)));
                    return t && (e = KEY_PREFIX + `#${n}#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=LevelEntityForCSharpConfigByMapIdAndEntityId.js.map

"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFurniturePresetConfigByAreaId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FurniturePresetConfig_1 = require("../Config/FurniturePresetConfig"),
    DB = "db_furniture.db",
    FILE = "j.家具DIY玩法.xlsx",
    TABLE = "FurniturePresetConfig",
    COMMAND = "select BinData from `FurniturePresetConfig` where AreaId=?",
    KEY_PREFIX = "FurniturePresetConfigByAreaId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFurniturePresetConfigByAreaId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configFurniturePresetConfigByAreaId.GetConfig"),
    CONFIG_STAT_PREFIX = "configFurniturePresetConfigByAreaId.GetConfig(";
exports.configFurniturePresetConfigByAreaId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            i = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (o) {
                var t = KEY_PREFIX + `#${n})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (r) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["AreaId", n])) {
                t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["AreaId", n]), i) {
                    const r = FurniturePresetConfig_1.FurniturePresetConfig.getRootAsFurniturePresetConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return o && (i = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FurniturePresetConfigByAreaId.js.map

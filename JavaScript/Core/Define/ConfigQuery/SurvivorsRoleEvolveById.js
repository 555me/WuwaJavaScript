"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSurvivorsRoleEvolveById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SurvivorsRoleEvolve_1 = require("../Config/SurvivorsRoleEvolve"),
    DB = "db_survivors.db",
    FILE = "x.幸存者_局内.xlsx",
    TABLE = "SurvivorsRoleEvolve",
    COMMAND = "select BinData from `SurvivorsRoleEvolve` where Id=?",
    KEY_PREFIX = "SurvivorsRoleEvolveById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSurvivorsRoleEvolveById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSurvivorsRoleEvolveById.GetConfig"),
    CONFIG_STAT_PREFIX = "configSurvivorsRoleEvolveById.GetConfig(";
exports.configSurvivorsRoleEvolveById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (i) {
                var t = KEY_PREFIX + `#${o})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (r) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), e) {
                    const r = SurvivorsRoleEvolve_1.SurvivorsRoleEvolve.getRootAsSurvivorsRoleEvolve(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return i && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SurvivorsRoleEvolveById.js.map

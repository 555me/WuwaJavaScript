"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSurvivorsWeaponEvolveById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SurvivorsWeaponEvolve_1 = require("../Config/SurvivorsWeaponEvolve"),
    DB = "db_survivors.db",
    FILE = "x.幸存者_局内.xlsx",
    TABLE = "SurvivorsWeaponEvolve",
    COMMAND = "select BinData from `SurvivorsWeaponEvolve` where Id=?",
    KEY_PREFIX = "SurvivorsWeaponEvolveById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSurvivorsWeaponEvolveById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSurvivorsWeaponEvolveById.GetConfig"),
    CONFIG_STAT_PREFIX = "configSurvivorsWeaponEvolveById.GetConfig(";
exports.configSurvivorsWeaponEvolveById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            e = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (n) {
                var t = KEY_PREFIX + `#${o})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (r) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), e) {
                    const r = SurvivorsWeaponEvolve_1.SurvivorsWeaponEvolve.getRootAsSurvivorsWeaponEvolve(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SurvivorsWeaponEvolveById.js.map

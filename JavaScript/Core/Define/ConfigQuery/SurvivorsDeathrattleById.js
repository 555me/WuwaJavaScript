"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSurvivorsDeathrattleById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SurvivorsDeathrattle_1 = require("../Config/SurvivorsDeathrattle"),
    DB = "db_survivors.db",
    FILE = "x.幸存者_怪物.xlsx",
    TABLE = "SurvivorsDeathrattle",
    COMMAND = "select BinData from `SurvivorsDeathrattle` where Id=?",
    KEY_PREFIX = "SurvivorsDeathrattleById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSurvivorsDeathrattleById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSurvivorsDeathrattleById.GetConfig"),
    CONFIG_STAT_PREFIX = "configSurvivorsDeathrattleById.GetConfig(";
exports.configSurvivorsDeathrattleById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (t) {
                var e = KEY_PREFIX + `#${o})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                e = void 0;
                if ([n, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), n) {
                    const r = SurvivorsDeathrattle_1.SurvivorsDeathrattle.getRootAsSurvivorsDeathrattle(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return t && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SurvivorsDeathrattleById.js.map

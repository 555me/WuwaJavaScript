"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMotorFightBuffGateRefreshById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MotorFightBuffGateRefresh_1 = require("../Config/MotorFightBuffGateRefresh"),
    DB = "db_motorfight.db",
    FILE = "m.摩托战斗_局内.xlsx",
    TABLE = "MotorFightBuffGateRefresh",
    COMMAND = "select BinData from `MotorFightBuffGateRefresh` where Id=?",
    KEY_PREFIX = "MotorFightBuffGateRefreshById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMotorFightBuffGateRefreshById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMotorFightBuffGateRefreshById.GetConfig"),
    CONFIG_STAT_PREFIX = "configMotorFightBuffGateRefreshById.GetConfig(";
exports.configMotorFightBuffGateRefreshById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            f = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (f) {
            if (t) {
                var i = KEY_PREFIX + `#${o})`;
                const n = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (n) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), n
            }
            if (f = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                i = void 0;
                if ([f, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), f) {
                    const n = MotorFightBuffGateRefresh_1.MotorFightBuffGateRefresh
                        .getRootAsMotorFightBuffGateRefresh(new byte_buffer_1.ByteBuffer(new Uint8Array(i
                            .buffer)));
                    return t && (f = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(f, n)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), n
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MotorFightBuffGateRefreshById.js.map

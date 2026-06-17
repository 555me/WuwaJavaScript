"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMotorQualityByQualityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MotorQuality_1 = require("../Config/MotorQuality"),
    DB = "db_motordiy.db",
    FILE = "m.摩托车自定义.xlsx",
    TABLE = "MotorQuality",
    COMMAND = "select BinData from `MotorQuality` where QualityId=?",
    KEY_PREFIX = "MotorQualityByQualityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMotorQualityByQualityId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMotorQualityByQualityId.GetConfig"),
    CONFIG_STAT_PREFIX = "configMotorQualityByQualityId.GetConfig(";
exports.configMotorQualityByQualityId = {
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
                var a = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (e) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["QualityId", o])) {
                a = void 0;
                if ([n, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["QualityId", o]),
                    n) {
                    const e = MotorQuality_1.MotorQuality.getRootAsMotorQuality(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(a.buffer)));
                    return t && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MotorQualityByQualityId.js.map

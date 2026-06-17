"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMotorGiftQualityByQualityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MotorGiftQuality_1 = require("../Config/MotorGiftQuality"),
    DB = "db_motorskin.db",
    FILE = "m.礼包外显表.xlsx",
    TABLE = "MotorGiftQuality",
    COMMAND = "select BinData from `MotorGiftQuality` where QualityId=?",
    KEY_PREFIX = "MotorGiftQualityByQualityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMotorGiftQualityByQualityId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMotorGiftQualityByQualityId.GetConfig"),
    CONFIG_STAT_PREFIX = "configMotorGiftQualityByQualityId.GetConfig(";
exports.configMotorGiftQualityByQualityId = {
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
                const f = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (f) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["QualityId", o])) {
                a = void 0;
                if ([n, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["QualityId", o]),
                    n) {
                    const f = MotorGiftQuality_1.MotorGiftQuality.getRootAsMotorGiftQuality(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(a.buffer)));
                    return t && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MotorGiftQualityByQualityId.js.map

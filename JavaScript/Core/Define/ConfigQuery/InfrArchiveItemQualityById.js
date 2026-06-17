"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configInfrArchiveItemQualityById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    InfrArchiveItemQuality_1 = require("../Config/InfrArchiveItemQuality"),
    DB = "db_infrastructure.db",
    FILE = "j.基建_档案馆.xlsx",
    TABLE = "InfrArchiveItemQuality",
    COMMAND = "select BinData from `InfrArchiveItemQuality` where Id=?",
    KEY_PREFIX = "InfrArchiveItemQualityById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configInfrArchiveItemQualityById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configInfrArchiveItemQualityById.GetConfig"),
    CONFIG_STAT_PREFIX = "configInfrArchiveItemQualityById.GetConfig(";
exports.configInfrArchiveItemQualityById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            o = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o) {
            if (t) {
                var e = KEY_PREFIX + `#${n})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (r) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                e = void 0;
                if ([o, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), o) {
                    const r = InfrArchiveItemQuality_1.InfrArchiveItemQuality.getRootAsInfrArchiveItemQuality(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return t && (o = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(o, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=InfrArchiveItemQualityById.js.map

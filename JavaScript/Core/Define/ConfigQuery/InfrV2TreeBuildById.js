"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configInfrV2TreeBuildById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    InfrV2TreeBuild_1 = require("../Config/InfrV2TreeBuild"),
    DB = "db_villageinfr.db",
    FILE = "j.基建V2.xlsx",
    TABLE = "InfrV2TreeBuild",
    COMMAND = "select BinData from `InfrV2TreeBuild` where Id=?",
    KEY_PREFIX = "InfrV2TreeBuildById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configInfrV2TreeBuildById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configInfrV2TreeBuildById.GetConfig"),
    CONFIG_STAT_PREFIX = "configInfrV2TreeBuildById.GetConfig(";
exports.configInfrV2TreeBuildById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            e = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (o) {
                var t = KEY_PREFIX + `#${n})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (f) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), e) {
                    const f = InfrV2TreeBuild_1.InfrV2TreeBuild.getRootAsInfrV2TreeBuild(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(t.buffer)));
                    return o && (e = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=InfrV2TreeBuildById.js.map

"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configInfrV2TreeBuildByMarkId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    InfrV2TreeBuild_1 = require("../Config/InfrV2TreeBuild"),
    DB = "db_villageinfr.db",
    FILE = "j.基建V2.xlsx",
    TABLE = "InfrV2TreeBuild",
    COMMAND = "select BinData from `InfrV2TreeBuild` where MarkId=?",
    KEY_PREFIX = "InfrV2TreeBuildByMarkId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configInfrV2TreeBuildByMarkId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configInfrV2TreeBuildByMarkId.GetConfig"),
    CONFIG_STAT_PREFIX = "configInfrV2TreeBuildByMarkId.GetConfig(";
exports.configInfrV2TreeBuildByMarkId = {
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
                var r = KEY_PREFIX + `#${n})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (t) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["MarkId", n])) {
                r = void 0;
                if ([e, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["MarkId", n]), e) {
                    const t = InfrV2TreeBuild_1.InfrV2TreeBuild.getRootAsInfrV2TreeBuild(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(r.buffer)));
                    return o && (e = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=InfrV2TreeBuildByMarkId.js.map

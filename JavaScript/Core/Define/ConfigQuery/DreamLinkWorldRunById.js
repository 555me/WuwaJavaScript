"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDreamLinkWorldRunById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DreamLinkWorldRun_1 = require("../Config/DreamLinkWorldRun"),
    DB = "db_dreamlink.db",
    FILE = "m.梦境链接活动.xlsx",
    TABLE = "DreamLinkWorldRun",
    COMMAND = "select BinData from `DreamLinkWorldRun` where Id=?",
    KEY_PREFIX = "DreamLinkWorldRunById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDreamLinkWorldRunById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDreamLinkWorldRunById.GetConfig"),
    CONFIG_STAT_PREFIX = "configDreamLinkWorldRunById.GetConfig(";
exports.configDreamLinkWorldRunById = {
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
                const r = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (r) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), e) {
                    const r = DreamLinkWorldRun_1.DreamLinkWorldRun.getRootAsDreamLinkWorldRun(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(t.buffer)));
                    return o && (e = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DreamLinkWorldRunById.js.map

"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configLineCrossGroupByGroupId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    LineCrossGroup_1 = require("../Config/LineCrossGroup"),
    DB = "db_linecross.db",
    FILE = "s.十字连线.xlsx",
    TABLE = "LineCrossGroup",
    COMMAND = "select BinData from `LineCrossGroup` where GroupId=?",
    KEY_PREFIX = "LineCrossGroupByGroupId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configLineCrossGroupByGroupId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configLineCrossGroupByGroupId.GetConfig"),
    CONFIG_STAT_PREFIX = "configLineCrossGroupByGroupId.GetConfig(";
exports.configLineCrossGroupByGroupId = {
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
                var r = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (t) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["GroupId", o])) {
                r = void 0;
                if ([e, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["GroupId", o]), e) {
                    const t = LineCrossGroup_1.LineCrossGroup.getRootAsLineCrossGroup(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(r.buffer)));
                    return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=LineCrossGroupByGroupId.js.map
